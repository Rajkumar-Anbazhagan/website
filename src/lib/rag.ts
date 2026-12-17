/**
 * Retrieval over the website's own content (the R in RAG).
 *
 * src/data/ragIndex.json holds every page of the site split into short passages (built by
 * `npm run rag:index`). This ranks those passages for a question with BM25 — the standard ranking used by
 * search engines — boosted by the page title and section heading, and expands each hit with the passage next
 * to it so Demi gets enough context. Demi then answers only from what is retrieved here.
 */
import index from '@/data/ragIndex.json'

export interface RagChunk {
  id: number
  url: string
  title: string
  heading: string
  text: string
  /** 'website' (this project), another site's host (e.g. tpfsoftware.com), or the knowledge/ file it came from */
  source?: string
}

export interface RagHit {
  url: string
  title: string
  section: string
  text: string
  score: number
}

const STOPWORDS = new Set(
  (
    'a an and are as at be but by can could do does for from had has have how i if in into is it its me my of on or ' +
    'our please should so tell than that the their them then there these they this to us was we what when where ' +
    'which who whom why will with would you your about any all also more most some such other tsi company use using used own owns'
  ).split(' '),
)

/** Visitors' words -> the words the site uses. */
const SYNONYMS = new Map<string, string[]>([
  ['office', ['location', 'hq', 'headquarter']],
  ['located', ['location', 'office']],
  ['where', ['location', 'office']],
  ['hiring', ['career', 'job', 'opening']],
  ['hire', ['career', 'job', 'opening']],
  ['job', ['career', 'opening', 'role']],
  ['work', ['career']],
  ['ceo', ['managing', 'director', 'executive']],
  ['leader', ['executive', 'team', 'director']],
  ['leadership', ['executive', 'team', 'director']],
  ['founded', ['born', 'history', 'since', '1986', '1988']],
  ['history', ['born', 'founded', 'since', 'year']],
  ['old', ['year', 'since', 'founded']],
  ['airline', ['aviation', 'airline']],
  ['bank', ['banking', 'financial']],
  ['hotel', ['hospitality', 'travel']],
  ['price', ['pricing', 'contact', 'briefing']],
  ['cost', ['pricing', 'contact', 'briefing']],
  ['email', ['contact', 'enquiry']],
  ['phone', ['contact']],
  ['certified', ['iso', 'certification', 'iata']],
  ['security', ['iso', '27001', 'secure']],
  ['test', ['testing', 'quality', 'zrtf']],
  ['ai', ['artificial', 'intelligence', 'genai', 'agentic']],
  ['genai', ['generative', 'ai']],
  ['owner', ['constellation', 'csi']],
  ['own', ['constellation', 'csi', 'subsidiary']],
  ['start', ['born', 'founded', 'history', 'since']],
  ['established', ['born', 'founded', 'history', 'since']],
  ['employee', ['career', 'engineer', 'people']],
  ['size', ['engineer', 'people', 'location']],
  ['parent', ['constellation', 'csi']],
])

function stem(w: string): string {
  if (w === 'hiring') return 'hire'
  if (w.length > 5 && w.endsWith('ing')) return w.slice(0, -3)
  if (w.length > 4 && w.endsWith('ies')) return `${w.slice(0, -3)}y`
  if (w.length > 4 && w.endsWith('es') && /(ch|sh|x|ss)es$/.test(w)) return w.slice(0, -2)
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1)
  if (w.length > 5 && w.endsWith('ed')) return w.slice(0, -2)
  return w
}

/** Synonym lookup keyed by the stemmed word, so "offices", "founded", "hiring" all match. */
const SYNONYMS_BY_STEM = new Map<string, string[]>()
for (const [k, v] of SYNONYMS) SYNONYMS_BY_STEM.set(stem(k), [...(SYNONYMS_BY_STEM.get(stem(k)) ?? []), ...v])

/** "z/TPF modernisation" -> ztpf, tpf, z, modernisation… (slash names are kept whole and split). */
export function tokenize(text: string): string[] {
  const out: string[] = []
  for (const word of text.toLowerCase().match(/[a-z0-9/.-]+/g) ?? []) {
    const parts = word.split(/[/.-]/).filter(Boolean)
    if (parts.length > 1) {
      const joined = parts.join('')
      if (!STOPWORDS.has(joined)) out.push(joined)
    }
    for (const p of parts) {
      if (p.length < 2 && !/^\d$/.test(p)) continue
      if (STOPWORDS.has(p)) continue
      out.push(stem(p))
    }
  }
  return out
}

// ── Build the BM25 index once per server process ──────────────────────────────

const CHUNKS: RagChunk[] = (index as { chunks: RagChunk[] }).chunks
const K1 = 1.4
const B = 0.7

interface DocStats {
  tf: Map<string, number>
  len: number
}

const docs: DocStats[] = CHUNKS.map((c) => {
  // Title and heading words count extra (a cheap form of field boosting).
  const tokens = [...tokenize(c.text), ...tokenize(c.heading), ...tokenize(c.heading), ...tokenize(c.title), ...tokenize(c.title)]
  const tf = new Map<string, number>()
  for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1)
  return { tf, len: tokens.length }
})
const avgLen = docs.reduce((n, d) => n + d.len, 0) / Math.max(docs.length, 1)
const df = new Map<string, number>()
for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1)

function idf(term: string): number {
  const n = df.get(term) ?? 0
  return Math.log(1 + (docs.length - n + 0.5) / (n + 0.5))
}

/** Query terms with weights: the visitor's own words count fully, synonyms count half. */
function queryTerms(query: string): Map<string, number> {
  const terms = new Map<string, number>()
  for (const t of tokenize(query)) terms.set(t, 1)
  // When the question is only common words ("Who owns TSI?"), its synonyms carry the whole search.
  const synWeight = terms.size === 0 ? 1 : 0.5
  // Synonyms come from the raw words, so a question word like "own" can expand even though it isn't searched.
  for (const raw of query.toLowerCase().match(/[a-z]+/g) ?? []) {
    for (const s of SYNONYMS_BY_STEM.get(stem(raw)) ?? []) {
      const st = stem(s)
      if (!terms.has(st)) terms.set(st, synWeight)
    }
  }
  return terms
}

/** Answers written for Demi (knowledge/*.md or .txt), as opposed to text read off a web page. */
function isCurated(c: RagChunk | undefined): boolean {
  return /\.(md|txt)$/i.test(c?.source ?? '')
}

const LEGAL_PAGES = new Set(['/privacy', '/terms', '/cookies'])
const isLegal = (url: string): boolean => LEGAL_PAGES.has(url) || /\/(privacy|terms|cookies?)(\.html)?$/i.test(url)
const LEGAL_WORDS = /privacy|cookie|terms|gdpr|personal data|legal|policy/i

function score(d: DocStats, terms: Map<string, number>): number {
  let s = 0
  for (const [t, w] of terms) {
    const f = d.tf.get(t)
    if (f === undefined) continue
    s += w * idf(t) * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * d.len) / avgLen)))
  }
  return s
}

/** Below this BM25 score a passage only shares a stray word with the question. */
export const MIN_SCORE = 4

const MAX_CONTEXT_WORDS = 200
const wordCount = (s: string): number => s.split(/\s+/).filter(Boolean).length

/** A hit plus the next passage on the same page, so short passages (lists, headings) carry their context. */
function withContext(i: number): string {
  const c = CHUNKS.at(i)
  if (c === undefined) return ''
  let text = c.text
  const next = CHUNKS.at(i + 1)
  const curated = isCurated(c)
  if (!curated && next !== undefined && next.url === c.url && next.source === c.source && wordCount(text) + wordCount(next.text) <= MAX_CONTEXT_WORDS) {
    text += `\n${next.heading !== c.heading && next.heading !== '' ? `${next.heading}: ` : ''}${next.text}`
  }
  return text
}

/**
 * The passages that best answer a question, at most `perPage` from one page.
 * Returns an empty list when nothing in the site is relevant.
 */
export function retrieve(query: string, limit = 6, perPage = 2): RagHit[] {
  const terms = queryTerms(query)
  if (terms.size === 0) return []
  const ranked = docs
    .map((d, i) => {
      const c = CHUNKS.at(i)
      const legal = isLegal(c?.url ?? '') && !LEGAL_WORDS.test(query)
      // Curated answers (knowledge/ files) rank a little above raw page text.
      const curated = isCurated(c)
      return { i, s: score(d, terms) * (legal ? 0.5 : 1) * (curated ? 1.25 : 1) }
    })
    .filter((r) => r.s >= MIN_SCORE)
    .sort((a, b) => b.s - a.s)
  const best = ranked[0]?.s ?? 0
  const perUrl = new Map<string, number>()
  const hits: RagHit[] = []
  for (const { i, s } of ranked) {
    if (hits.length >= limit || s < best * 0.25) break
    const c = CHUNKS.at(i)
    if (c === undefined) continue
    const n = perUrl.get(c.url) ?? 0
    if (n >= perPage) continue
    perUrl.set(c.url, n + 1)
    const curated = isCurated(c)
    hits.push({
      url: c.url,
      title: curated ? 'TSI FAQ' : c.title,
      section: c.heading,
      text: withContext(i),
      score: Math.round(s * 100) / 100,
    })
  }
  return hits
}

export const RAG_INFO = {
  builtAt: (index as { builtAt: string }).builtAt,
  pages: (index as { pages: number }).pages,
  passages: CHUNKS.length,
}
