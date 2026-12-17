#!/usr/bin/env node
/**
 * Builds Demi's knowledge index (RAG) from the website itself.
 *
 * Two sources:
 *   1. every page of a running copy of the site, and
 *   2. the Markdown/text documents in knowledge/ (FAQ, brochures, company documents).
 *
 * Crawls every page of a running copy of the site (following internal links from the home page), keeps the
 * visible page text, splits it into short passages by heading, and writes src/data/ragIndex.json. Demi's
 * search_tsi_site tool retrieves from that file.
 *
 * Usage:  npm run dev   (in another terminal)
 *         npm run rag:index            # crawls http://localhost:3000
 *         npm run rag:index -- https://staging.example.com
 */
import { writeFileSync, mkdirSync, readdirSync, readFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const BASE = (process.argv[2] ?? 'http://localhost:3000').replace(/\/+$/, '')
/**
 * Other public TSI sites to learn from as well (the current live tpfsoftware.com). Their pages are cited by
 * full address, since they aren't pages of this project. Pass --no-external to index only this project.
 */
const EXTERNAL_SITES = process.argv.includes('--no-external') ? [] : ['https://tpfsoftware.com']
const MAX_EXTERNAL_PAGES = 100
const EXTERNAL_DELAY_MS = 400 // be gentle with the live server
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const OUT = resolve(ROOT, 'src/data/ragIndex.json')
const KNOWLEDGE_DIR = resolve(ROOT, 'knowledge')
const MAX_PAGES = 300
const SKIP = /^\/(studio|api|_next)(\/|$)|\.(png|jpe?g|svg|webp|gif|mp4|pdf|ico|xml|txt|json|css|js)$/i
const TARGET_WORDS = 140 // passage size; long sections are split near this
const MAX_WORDS = 220

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'", '#x27': "'", mdash: '—', ndash: '–', middot: '·', hellip: '…', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', copy: '©', reg: '®', trade: '™' }
function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z0-9]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)
      return Number.isFinite(n) ? String.fromCodePoint(n) : m
    }
    return ENTITIES[e.toLowerCase()] ?? m
  })
}

const clean = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()

/** Leftovers of broken markup, e.g. 'a > .uk-card" style="…">', which aren't page text. */
const junk = (s) => s.replace(/(?:[\w-]+ > )+\.[\w-]+"(?: [\w-]+="[^"]*")*>/g, ' ')

/** The page's visible content: <main> without scripts, styles, svg, nav, footer, forms. */
function mainHtml(html) {
  const m = html.match(/<main[\s\S]*?>([\s\S]*)<\/main>/i)
  let body = m ? m[1] : html
  // <aside> holds the chatbot itself, which must not become part of its own knowledge.
  for (const tag of ['script', 'style', 'svg', 'noscript', 'nav', 'footer', 'form', 'video', 'template', 'button', 'aside']) {
    body = body.replace(new RegExp(`<${tag}[\\s\\S]*?</${tag}>`, 'gi'), ' ')
  }
  return body.replace(/<!--[\s\S]*?-->/g, ' ')
}

/** Splits the page into {heading, text} sections at h1–h4; block tags become line breaks. */
function sections(html) {
  html = junk(html)
  const out = []
  let heading = ''
  const parts = html.split(/(<h[1-4][^>]*>[\s\S]*?<\/h[1-4]>)/i)
  for (const part of parts) {
    const h = part.match(/^<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>$/i)
    if (h) {
      const text = clean(h[1])
      // A real heading is short; a long one is broken markup that swallowed body text, so keep it as text.
      if (text.length <= 150) {
        heading = text
        continue
      }
    }
    const text = decode(
      part
        .replace(/<(br|\/p|\/li|\/div|\/dd|\/dt|\/tr|\/blockquote)[^>]*>/gi, '\n')
        .replace(/<li[^>]*>/gi, '\n- ')
        .replace(/<[^>]+>/g, ' '),
    )
      .split('\n')
      .map((l) => l.replace(/\s+/g, ' ').trim())
      .filter((l) => l.length > 1 && l !== '-')
      // Lines of leaked CSS selectors / attributes from broken markup (e.g. 'div > a > .uk-card"').
      .map((l) => l.replace(/(?:^|\s)(?:[\w-]+ > )*\.[\w-]+"\S*/g, ' ').replace(/(?:^|\s)style="[^"]*">?/g, ' ').trim())
      .filter((l) => l.length > 1)
      .join('\n')
    if (text.length > 20) out.push({ heading, text })
  }
  return out
}

const words = (s) => s.split(/\s+/).filter(Boolean).length

/** Turns sections into passages of roughly TARGET_WORDS, splitting long ones at line breaks. */
function passages(secs) {
  const out = []
  for (const { heading, text } of secs) {
    let buf = []
    let n = 0
    const flush = () => {
      if (buf.length) out.push({ heading, text: buf.join('\n') })
      buf = []
      n = 0
    }
    for (const line of text.split('\n')) {
      const w = words(line)
      if (n > 0 && n + w > MAX_WORDS) flush()
      buf.push(line)
      n += w
      if (n >= TARGET_WORDS) flush()
    }
    flush()
  }
  // Merge tiny passages into the previous one of the same heading.
  const merged = []
  for (const p of out) {
    const prev = merged[merged.length - 1]
    if (prev && prev.heading === p.heading && words(prev.text) + words(p.text) <= MAX_WORDS && words(p.text) < 40) {
      prev.text += '\n' + p.text
    } else merged.push({ ...p })
  }
  return merged
}

function links(html, base) {
  const out = new Set()
  for (const m of html.matchAll(/href="([^"#?]+)/g)) {
    let href = decode(m[1])
    if (href.startsWith(base)) href = href.slice(base.length) || '/'
    href = href.replace(/^https?:\/\/www\./, 'https://')
    if (href.startsWith(base)) href = href.slice(base.length) || '/'
    if (!href.startsWith('/') || href.startsWith('//') || SKIP.test(href)) continue
    out.add(href.replace(/\/+$/, '') || '/')
  }
  return out
}

/**
 * Documents in knowledge/: Markdown (.md) or plain text (.txt). Optional front matter gives the title and the
 * default page to cite (title: …, page: /about). Each "## " heading starts a passage (in a FAQ, one question);
 * a line "Page: /path" inside a passage sets the page to cite for it.
 */
function knowledgeDocs() {
  if (!existsSync(KNOWLEDGE_DIR)) return []
  const docs = []
  for (const file of readdirSync(KNOWLEDGE_DIR).sort()) {
    if (!/\.(md|txt)$/i.test(file)) continue
    let raw = readFileSync(resolve(KNOWLEDGE_DIR, file), 'utf8').replace(/<!--[\s\S]*?-->/g, '')
    const meta = {}
    const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
    if (fm) {
      for (const line of fm[1].split(/\r?\n/)) {
        const m = line.match(/^(\w+):\s*(.+)$/)
        if (m) meta[m[1]] = m[2].trim()
      }
      raw = raw.slice(fm[0].length)
    }
    const title = meta.title ?? file.replace(/\.(md|txt)$/i, '')
    const page = meta.page ?? '/contact'
    const secs = []
    let heading = 'Overview'
    let buf = []
    const flush = () => {
      const text = buf.join('\n').trim()
      if (text) secs.push({ heading, text })
      buf = []
    }
    for (const line of raw.split(/\r?\n/)) {
      const h = line.match(/^#{1,3}\s+(.+)/)
      if (h) {
        flush()
        heading = h[1].trim()
      } else buf.push(line)
    }
    flush()
    const byPage = new Map()
    for (const sec of secs) {
      const pm = sec.text.match(/^Page:\s*(\S+)\s*$/m)
      const url = pm ? pm[1] : page
      const text = sec.text.replace(/^Page:.*$/m, '').replace(/\*\*/g, '').trim()
      for (const p of passages([{ heading: sec.heading, text }])) {
        if (!byPage.has(url)) byPage.set(url, [])
        byPage.get(url).push(p)
      }
    }
    for (const [url, ps] of byPage) docs.push({ url, title, source: file, passages: ps })
    console.log(`knowledge/${file.padEnd(35)} ${String(secs.length).padStart(3)} passages`)
  }
  return docs
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/**
 * Crawls one site from its home page and sitemap. For an external site, pages are recorded by full address and
 * a site that can't be reached is skipped with a warning; for this project the site must be running.
 */
async function crawl(base, external) {
  const queue = ['/']
  const seen = new Set(queue)
  const docs = []
  const limit = external ? MAX_EXTERNAL_PAGES : MAX_PAGES
  const label = external ? new URL(base).host : 'website'
  try {
    const sm = await fetch(`${base}/sitemap.xml`).then((r) => (r.ok ? r.text() : ''))
    for (const m of sm.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const path = new URL(m[1]).pathname.replace(/\/+$/, '') || '/'
      if (!seen.has(path) && !SKIP.test(path)) (seen.add(path), queue.push(path))
    }
  } catch {
    /* sitemap is optional */
  }

  while (queue.length && docs.length < limit) {
    const path = queue.shift()
    if (external && docs.length > 0) await sleep(EXTERNAL_DELAY_MS)
    let res
    try {
      res = await fetch(base + path, { redirect: 'follow', headers: { 'User-Agent': 'tsi-rag-indexer' } })
    } catch (e) {
      if (external && docs.length === 0) {
        console.warn(`Cannot reach ${base}; skipping it.  (${e.message})`)
        return []
      }
      if (external) continue
      console.error(`Cannot reach ${base} — is the site running?  (${e.message})`)
      process.exit(1)
    }
    if (!res.ok || !(res.headers.get('content-type') ?? '').includes('text/html')) {
      console.warn(`skip ${path} (${res.status})`)
      continue
    }
    const html = await res.text()
    for (const l of links(html, base)) if (!seen.has(l)) (seen.add(l), queue.push(l))

    const title = clean(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? path).replace(/\s*[|–—-]\s*(TSI|TPF Software).*$/i, '')
    const description = decode(html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? '')
    const ps = passages(sections(mainHtml(html)))
    if (ps.some((x) => /^Article Coming Soon$/i.test(x.heading))) {
      console.log(`${path.padEnd(45)} skipped (placeholder page)`)
      continue
    }
    if (description) ps.unshift({ heading: 'Overview', text: description })
    const url = external ? base + (path === '/' ? '/' : path) : path
    docs.push({ url, title: title || path, source: label, passages: ps })
    console.log(`${(external ? label + path : path).padEnd(45)} ${String(ps.length).padStart(3)} passages`)
  }
  return docs
}

async function main() {
  const docs = await crawl(BASE, false)
  for (const site of EXTERNAL_SITES) {
    console.log(`\n— ${site}`)
    docs.push(...(await crawl(site, true)))
  }
  console.log('')
  docs.push(...knowledgeDocs())

  // Drop passages repeated on many pages (shared banners, CTAs), keep the first copy.
  const counts = new Map()
  for (const d of docs) for (const p of d.passages) counts.set(p.text, (counts.get(p.text) ?? 0) + 1)
  const firstSeen = new Set()
  // The same text on this project and on the live site is kept once (this project's copy comes first).
  const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  const seenAnywhere = new Set()
  const chunks = []
  for (const d of docs) {
    for (const p of d.passages) {
      const repeated = (counts.get(p.text) ?? 0) > 2
      if (repeated && firstSeen.has(p.text)) continue
      if (d.source !== 'website' && seenAnywhere.has(norm(p.text))) continue
      firstSeen.add(p.text)
      seenAnywhere.add(norm(p.text))
      chunks.push({ id: chunks.length, url: d.url, title: d.title, heading: p.heading, text: p.text, source: d.source ?? 'website' })
    }
  }

  mkdirSync(dirname(OUT), { recursive: true })
  writeFileSync(OUT, JSON.stringify({ builtAt: new Date().toISOString(), sources: [BASE, ...EXTERNAL_SITES, 'knowledge/'], pages: docs.length, chunks }, null, 1))
  console.log(`\n${docs.length} pages, ${chunks.length} passages -> ${OUT}`)
}

void main()
