'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, Copy, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DemiMessage } from './useDemiChat'

const SITE_PATH = /^\/(services|industries|products|contact|careers|about|insights|newsroom)/
const LIVE_SITE = /^https:\/\/(www\.)?tpfsoftware\.com\//
const LINK_PATTERN =
  /(https:\/\/(?:www\.)?tpfsoftware\.com\/[\w./-]*|(?<![\w.])\/(?:services|industries|products|contact|careers|about|insights|newsroom)[a-z0-9/-]*)/g
/** Lines like "Pages: /a, /b", "- Source: /about", "Pages used: …" — shown as source chips, not body text. */
const SOURCE_LABELS = new Set(['page', 'pages', 'pages used', 'source', 'sources', 'more details', 'product details', 'see'])

function isSourceLine(line: string): boolean {
  const colon = line.indexOf(':')
  if (colon < 0 || colon > 20) return false
  const label = line.slice(0, colon).replace(/^-\s*/, '').trim().toLowerCase()
  return SOURCE_LABELS.has(label)
}

/** Turns on-site paths and tpfsoftware.com addresses inside a line of text into links. */
function Linkified({ text, linkClass }: { text: string; linkClass: string }): JSX.Element {
  const parts = text.split(LINK_PATTERN)
  return (
    <>
      {parts.map((part, i) => {
        const url = part.replace(/[.,)]+$/, '')
        const rest = part.slice(url.length)
        if (LIVE_SITE.test(url)) {
          return (
            <span key={i}>
              <a href={url} target="_blank" rel="noopener noreferrer" className={cn('underline underline-offset-2', linkClass)}>
                {url.replace(/^https:\/\/(www\.)?/, '')}
              </a>
              {rest}
            </span>
          )
        }
        if (SITE_PATH.test(url)) {
          return (
            <span key={i}>
              <Link href={url} className={cn('underline underline-offset-2', linkClass)}>
                {url}
              </Link>
              {rest}
            </span>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

/** Linkified text with **bold** spans rendered (answers come back with light Markdown). */
function Inline({ text, linkClass, strongClass }: { text: string; linkClass: string; strongClass: string }): JSX.Element {
  const parts = text.split(/\*\*([^*]+)\*\*/g)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className={cn('font-semibold', strongClass)}>
            <Linkified text={part} linkClass={linkClass} />
          </strong>
        ) : (
          <Linkified key={i} text={part} linkClass={linkClass} />
        ),
      )}
    </>
  )
}

const LABELS = new Map<string, string>([
  ['ai-generative-ai', 'AI & Generative AI'],
  ['tpf-modernization', 'TPF Modernization'],
  ['app-dev-modernization', 'App Dev & Modernization'],
  ['cloud-infrastructure', 'Cloud & Infrastructure'],
  ['about', 'About TSI'],
  ['contact', 'Contact'],
  ['tpfgi', 'z/TPFGI'],
  ['df-explorer', 'DF Explorer'],
])
const WORDS = new Map<string, string>([
  ['ai', 'AI'],
  ['genai', 'GenAI'],
  ['tpf', 'TPF'],
  ['qa', 'QA'],
  ['it', 'IT'],
  ['df', 'DF'],
  ['iata', 'IATA'],
])

/** Readable label for a source link, e.g. /services/ai-generative-ai -> AI & Generative AI, /products/ztpfgi -> z/TPFGI. */
function sourceLabel(url: string): string {
  const path = url.replace(/^https:\/\/(www\.)?tpfsoftware\.com/, '').replace(/\.html$/, '')
  const slug = path.split('/').filter(Boolean).pop() ?? 'home'
  const known = LABELS.get(slug)
  const label =
    known ??
    (/^z[a-z]{2,6}$/.test(slug)
      ? 'z/' + slug.slice(1).toUpperCase()
      : slug
          .split(/[-_]+/)
          .map((w) => WORDS.get(w) ?? w.charAt(0).toUpperCase() + w.slice(1))
          .join(' '))
  return label
}

/**
 * Formats an answer: paragraphs, "- " lines as a real bullet list, and source/page lines collected into chips
 * under the answer.
 */
function FormattedAnswer({ text, tone }: { text: string; tone: Tone }): JSX.Element {
  const sources: string[] = []
  type Block =
    | { kind: 'p'; text: string }
    | { kind: 'h'; text: string }
    | { kind: 'ul'; items: string[] }
    | { kind: 'ol'; items: string[] }
  const blocks: Block[] = []
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (line === '' || /^-{3,}$/.test(line)) {
      blocks.push({ kind: 'p', text: '' })
      continue
    }
    if (isSourceLine(line.replace(/\*\*/g, ''))) {
      for (const m of line.matchAll(LINK_PATTERN)) sources.push(m[0].replace(/[.,)]+$/, ''))
      continue
    }
    const heading = line.match(/^#{1,4}\s+(.*)$/)
    const bullet = line.match(/^[-•*]\s+(.*)$/)
    const numbered = line.match(/^\d{1,2}[.)]\s+(.*)$/)
    const prev = blocks[blocks.length - 1]
    if (heading?.[1] !== undefined) {
      blocks.push({ kind: 'h', text: heading[1].replace(/\*\*/g, '') })
    } else if (bullet?.[1] !== undefined) {
      if (prev?.kind === 'ul') prev.items.push(bullet[1])
      else blocks.push({ kind: 'ul', items: [bullet[1]] })
    } else if (numbered?.[1] !== undefined) {
      if (prev?.kind === 'ol') prev.items.push(numbered[1])
      else blocks.push({ kind: 'ol', items: [numbered[1]] })
    } else {
      blocks.push({ kind: 'p', text: line })
    }
  }
  const unique = [...new Set(sources)]
  const shown = blocks.filter((b, i) => !(b.kind === 'p' && b.text === '' && (i === 0 || blocks[i - 1]?.kind !== 'p')))

  return (
    <div className="space-y-2.5">
      {shown.map((b, i) => {
        if (b.kind === 'ul' || b.kind === 'ol') {
          return (
            <ul key={i} className="space-y-1.5">
              {b.items.map((item, j) => (
                <li key={j} className="flex gap-2.5">
                  {b.kind === 'ol' ? (
                    <span
                      className={cn(
                        'mt-[0.2em] w-5 h-5 rounded-full shrink-0 flex items-center justify-center text-[11px] font-semibold',
                        tone.number,
                      )}
                    >
                      {j + 1}
                    </span>
                  ) : (
                    <span className={cn('mt-[0.6em] w-1.5 h-1.5 rounded-full shrink-0', tone.bullet)} />
                  )}
                  <span className="min-w-0">
                    <Inline text={item} linkClass={tone.link} strongClass={tone.strong} />
                  </span>
                </li>
              ))}
            </ul>
          )
        }
        if (b.text === '') return null
        if (b.kind === 'h') {
          return (
            <p key={i} className={cn('font-semibold pt-1', tone.strong)}>
              {b.text}
            </p>
          )
        }
        return (
          <p key={i}>
            <Inline text={b.text} linkClass={tone.link} strongClass={tone.strong} />
          </p>
        )
      })}
      {unique.length > 0 && (
        <div className={cn('flex flex-wrap items-center gap-1.5 pt-2 mt-1 border-t', tone.divider)}>
          <span className={cn('text-[12px] font-semibold uppercase tracking-[1px] mr-1', tone.muted)}>Sources</span>
          {unique.map((url) => {
            const external = LIVE_SITE.test(url)
            const cls = cn('inline-flex items-center gap-1 text-[12.5px] rounded-md px-2 py-0.5 transition-colors', tone.chip)
            return external ? (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" className={cls}>
                {sourceLabel(url)} <ArrowUpRight size={11} />
              </a>
            ) : (
              <Link key={url} href={url} className={cls}>
                {sourceLabel(url)} <ArrowRight size={11} />
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}

function timeOf(at: number | undefined): string {
  return at === undefined ? '' : new Date(at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

/** Copies an answer's text (without the formatting) to the clipboard. */
function CopyButton({ text, className }: { text: string; className: string }): JSX.Element {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(text.replace(/\*\*/g, '')).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 1600)
        })
      }}
      aria-label={copied ? 'Copied' : 'Copy answer'}
      title={copied ? 'Copied' : 'Copy answer'}
      className={cn('inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 transition-colors', className)}
    >
      {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  )
}

interface Tone {
  user: string
  bot: string
  chip: string
  link: string
  dot: string
  bullet: string
  number: string
  strong: string
  divider: string
  muted: string
  avatar: string
  /** Time stamps and the copy button (rich tones only). */
  meta: string
  copy: string
}

const TONES: Record<'light' | 'dark' | 'glass' | 'card', Tone> = {
  light: {
    user: 'bg-navy text-white rounded-2xl rounded-tr-sm px-3.5 py-2',
    bot: 'bg-light border border-border text-slate rounded-2xl rounded-tl-sm px-3.5 py-2.5',
    chip: 'text-navy bg-white border border-border hover:border-gold',
    link: 'text-gold-600 hover:text-navy',
    dot: 'bg-navy/40',
    bullet: 'bg-gold',
    number: 'bg-navy text-white',
    strong: 'text-navy',
    divider: 'border-border',
    muted: 'text-muted',
    avatar: 'text-gold',
    meta: 'text-slate-400',
    copy: 'text-slate-400 hover:text-navy hover:bg-slate-100',
  },
  dark: {
    user: 'bg-gold text-navy font-medium rounded-2xl rounded-tr-sm px-3.5 py-2',
    bot: 'bg-white/[0.08] border border-white/15 text-white/90 rounded-2xl rounded-tl-sm px-3.5 py-2.5',
    chip: 'text-white/90 bg-white/[0.06] border border-white/20 hover:border-gold hover:text-gold',
    link: 'text-gold hover:text-white',
    dot: 'bg-white/60',
    bullet: 'bg-gold',
    number: 'bg-gold text-navy',
    strong: 'text-white',
    divider: 'border-white/10',
    muted: 'text-white/45',
    avatar: 'text-gold',
    meta: 'text-white/35',
    copy: 'text-white/40 hover:text-white hover:bg-white/[0.08]',
  },
  /** Dark glass (kept for dark surfaces). */
  glass: {
    user: 'bg-white/[0.10] border border-white/10 text-white rounded-2xl rounded-br-md px-3.5 py-2',
    bot: 'text-white/[0.88]',
    chip: 'text-white/80 bg-white/[0.06] border border-white/[0.12] hover:border-gold/60 hover:text-gold',
    link: 'text-gold-300 hover:text-white decoration-gold/40',
    dot: 'bg-white/60',
    bullet: 'bg-gold/80',
    number: 'bg-gold/90 text-navy',
    strong: 'text-white',
    divider: 'border-white/[0.08]',
    muted: 'text-white/40',
    avatar: 'text-gold',
    meta: 'text-white/35',
    copy: 'text-white/40 hover:text-white hover:bg-white/[0.08]',
  },
  /** The homepage assistant panel: white answer cards on a soft grey-blue page, navy question bubbles. */
  card: {
    user: 'bg-gradient-to-br from-[#14315f] to-[#0b1f44] text-white rounded-2xl rounded-br-md px-4 py-2.5 shadow-[0_6px_16px_-6px_rgba(11,31,68,0.45)]',
    bot: 'bg-white text-[#24324a] rounded-2xl rounded-tl-md px-4 py-3.5 border border-[#e3e8f1] shadow-[0_2px_10px_-4px_rgba(15,35,75,0.12)]',
    chip: 'text-[#0b1f44] bg-[#f4f6fa] border border-[#dfe5ee] hover:border-gold hover:bg-[#fbf6e8]',
    link: 'text-[#9a7a1f] hover:text-[#0b1f44] decoration-gold/50',
    dot: 'bg-[#0b1f44]/40',
    bullet: 'bg-gold',
    number: 'bg-[#0b1f44] text-white',
    strong: 'text-[#0b1f44]',
    divider: 'border-[#eaeef5]',
    muted: 'text-[#8a96aa]',
    avatar: 'text-gold',
    meta: 'text-[#94a0b4]',
    copy: 'text-[#94a0b4] hover:text-[#0b1f44] hover:bg-[#eef1f7]',
  },
}

export default function DemiMessages({
  messages,
  loading,
  tone = 'light',
  textClass = 'text-[15px]',
}: {
  messages: DemiMessage[]
  loading: boolean
  tone?: 'light' | 'dark' | 'glass' | 'card'
  /** Text size of the messages, e.g. 'text-[15px]' (the hero chat lets visitors change it). */
  textClass?: string
}): JSX.Element {
  const t = tone === 'card' ? TONES.card : tone === 'glass' ? TONES.glass : tone === 'dark' ? TONES.dark : TONES.light
  // Rich tones (the hero panel) show avatars, times, a copy button and a searching label.
  const glass = tone === 'glass' || tone === 'card'
  return (
    <div className={glass ? 'space-y-5' : 'space-y-3'}>
      {messages.map((m, i) =>
        m.role === 'user' ? (
          <div key={i} data-role="user" className="flex flex-col items-end gap-1">
            <div className={cn('max-w-[85%] leading-relaxed whitespace-pre-wrap', textClass, t.user)}>{m.content}</div>
            {glass && m.at !== undefined && <span className={cn('text-[11.5px] pr-1', t.meta)}>{timeOf(m.at)}</span>}
          </div>
        ) : (
          <div key={i} className={cn('flex', glass ? 'gap-3' : 'gap-2')}>
            {glass ? (
              <span className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center bg-gradient-to-br from-gold-300 to-gold-600 text-navy shadow-[0_0_0_3px_rgba(200,169,81,0.15)]">
                <Sparkles size={13} strokeWidth={2.4} />
              </span>
            ) : (
              <Sparkles size={15} className={cn('mt-1.5 shrink-0', t.avatar)} />
            )}
            <div className={cn('min-w-0 space-y-2', glass ? 'flex-1 pt-0.5' : 'max-w-[88%]')}>
              <div className={cn('leading-[1.65]', textClass, t.bot)}>
                <FormattedAnswer text={m.content} tone={t} />
              </div>
              {m.links != null && m.links.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {m.links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={cn('inline-flex items-center gap-1 text-[13.5px] rounded-full px-2.5 py-1 transition-colors', t.chip)}
                    >
                      {l.title} <ArrowRight size={12} />
                    </Link>
                  ))}
                </div>
              )}
              {glass && (
                <div className={cn('flex items-center gap-2 text-[11.5px] pl-1', t.meta)}>
                  {m.at !== undefined && <span>{timeOf(m.at)}</span>}
                  <CopyButton text={m.content} className={t.copy} />
                </div>
              )}
            </div>
          </div>
        ),
      )}
      {loading && (
        <div className={cn('flex items-center', glass ? 'gap-3' : 'gap-2')} aria-live="polite">
          {glass ? (
            <span className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center bg-gradient-to-br from-gold-300 to-gold-600 text-navy">
              <Sparkles size={13} strokeWidth={2.4} />
            </span>
          ) : (
            <Sparkles size={15} className={cn('shrink-0', t.avatar)} />
          )}
          <div className={cn('flex items-center gap-1', glass ? 'py-2' : cn('px-3.5 py-3', t.bot))}>
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className={cn('w-1.5 h-1.5 rounded-full', t.dot)}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: d * 0.15 }}
              />
            ))}
            {glass && <span className={cn('ml-2 text-[13px]', t.meta)}>Searching TSI&apos;s knowledge…</span>}
          </div>
        </div>
      )}
    </div>
  )
}
