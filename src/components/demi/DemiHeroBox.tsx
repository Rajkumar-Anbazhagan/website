'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { AnimatePresence, motion, type MotionStyle } from 'framer-motion'
import { ArrowUp, Maximize2, Minimize2, Minus, RotateCcw, ShieldCheck, Sparkles, Square, Type, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import DemiMessages from './DemiMessages'
import { useDemiChat } from './useDemiChat'

const SUGGESTIONS = ['AI & GenAI services', 'z/TPF modernization', 'Airlines & banking', 'Contact TSI']
const WELCOME_TOPICS = ['What does TSI do?', 'Which industries do you serve?', 'Where are your offices?', 'Open roles at TSI']
const FOLLOW_UPS = ['Tell me more', 'Which clients use this?', 'Book an executive briefing', 'How do I contact TSI?']
const TEXT_SIZES = [
  { label: 'Small text', cls: 'text-[14px]' },
  { label: 'Medium text', cls: 'text-[15px]' },
  { label: 'Large text', cls: 'text-[17px]' },
] as const
const MIN_WIDTH = 320
const MAX_SHARE = 0.75 // of the hero's width
const GAP = 16 // space between the panel and the hero's edges
const SITE_HEADER = 64 // the fixed site header above the hero
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

/** bar: the compact bar on the seam · open: panel docked right · min: a small tab · max: the whole hero. */
type Mode = 'bar' | 'open' | 'min' | 'max'

function useIsDesktop(): boolean {
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = (): void => setDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return (): void => mq.removeEventListener('change', update)
  }, [])
  return desktop
}

/** Default panel width: half of the video side on wide screens, a little more on laptops. */
function defaultWidth(heroWidth: number): number {
  const share = heroWidth >= 1280 ? 0.25 : 0.3
  return Math.round(Math.min(Math.max(heroWidth * share, 360), 520))
}

function HeaderButton({
  label,
  onClick,
  children,
  danger = false,
}: {
  label: string
  onClick: () => void
  children: ReactNode
  danger?: boolean
}): JSX.Element {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        'w-8 h-8 rounded-lg flex items-center justify-center text-white/70 transition-colors',
        danger ? 'hover:bg-red-500 hover:text-white' : 'hover:bg-white/[0.12] hover:text-white',
      )}
    >
      {children}
    </button>
  )
}

/**
 * Demi on the homepage hero. Idle, it is a compact bar on the seam between text and video. Once a visitor asks, it
 * becomes a panel docked to the hero's right edge, which can be resized (drag its left edge), minimized to a small
 * tab, maximized over the whole hero, or closed. Closing or starting a new chat deletes the conversation: nothing
 * is kept (see useDemiChat).
 */
export default function DemiHeroBox(): JSX.Element {
  const { messages, loading, send, stop, reset } = useDemiChat()
  const desktop = useIsDesktop()
  const [mode, setMode] = useState<Mode>('bar')
  const [input, setInput] = useState('')
  const [width, setWidth] = useState<number | null>(null)
  const [dragging, setDragging] = useState(false)
  const [sizeIndex, setSizeIndex] = useState(1)
  const [unread, setUnread] = useState(false)
  const panelRef = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const seenRef = useRef(0)

  const heroWidth = useCallback((): number => panelRef.current?.parentElement?.clientWidth ?? window.innerWidth, [])
  const clampWidth = useCallback(
    (w: number): number => Math.round(Math.min(Math.max(w, MIN_WIDTH), heroWidth() * MAX_SHARE - GAP)),
    [heroWidth],
  )

  // Show the start of the newest exchange: the visitor's question with the answer below it.
  useEffect(() => {
    const box = scrollRef.current
    if (box === null) return
    const questions = box.querySelectorAll<HTMLElement>('[data-role="user"]')
    const last = questions[questions.length - 1]
    box.scrollTo({ top: last !== undefined ? last.offsetTop - 12 : box.scrollHeight, behavior: 'smooth' })
  }, [messages, loading, mode])

  // A reply that arrives while minimized lights the tab's dot.
  useEffect(() => {
    if (mode === 'min' && messages.length > seenRef.current) setUnread(true)
    if (mode !== 'min') {
      seenRef.current = messages.length
      setUnread(false)
    }
  }, [messages, mode])

  // Esc leaves the maximized view.
  useEffect(() => {
    if (mode !== 'max') return
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') setMode('open')
    }
    window.addEventListener('keydown', onKey)
    return (): void => window.removeEventListener('keydown', onKey)
  }, [mode])

  // Keep a dragged width valid when the window is resized.
  useEffect(() => {
    if (!desktop) return
    const onResize = (): void => setWidth((w) => (w === null ? w : clampWidth(w)))
    window.addEventListener('resize', onResize)
    return (): void => window.removeEventListener('resize', onResize)
  }, [desktop, clampWidth])

  // Grow the message box with its text, up to about five lines.
  useEffect(() => {
    const el = inputRef.current
    if (el === null) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 132)}px`
  }, [input, mode])

  function ask(text: string): void {
    if (text.trim() === '' || loading) return
    if (mode === 'bar' || mode === 'min') setMode('open')
    void send(text)
    setInput('')
  }

  function onSubmit(e: FormEvent): void {
    e.preventDefault()
    ask(input)
  }

  function onInputKey(e: ReactKeyboardEvent<HTMLTextAreaElement>): void {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      ask(input)
    }
  }

  function close(): void {
    reset()
    setInput('')
    setMode('bar')
  }

  function newChat(): void {
    reset()
    setInput('')
    inputRef.current?.focus()
  }

  // ── Resizing: drag the panel's left edge, or focus the handle and use the arrow keys ──
  function startDrag(e: ReactPointerEvent<HTMLDivElement>): void {
    if (mode !== 'open') return
    e.preventDefault()
    const hero = panelRef.current?.parentElement?.getBoundingClientRect()
    if (hero === undefined) return
    setDragging(true)
    const onMove = (ev: PointerEvent): void => setWidth(clampWidth(hero.right - GAP - ev.clientX))
    const onUp = (): void => {
      setDragging(false)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const currentWidth = width ?? (typeof window === 'undefined' ? 400 : defaultWidth(heroWidth()))

  function onHandleKey(e: ReactKeyboardEvent<HTMLDivElement>): void {
    const step = e.shiftKey ? 80 : 24
    if (e.key === 'ArrowLeft') setWidth(clampWidth(currentWidth + step))
    else if (e.key === 'ArrowRight') setWidth(clampWidth(currentWidth - step))
    else if (e.key === 'Home') setWidth(clampWidth(heroWidth() * MAX_SHARE))
    else if (e.key === 'End') setWidth(MIN_WIDTH)
    else return
    e.preventDefault()
  }

  // ── Idle: the compact bar on the seam ──
  if (mode === 'bar') {
    return (
      <div className="relative z-20 px-6 pb-10 lg:p-0 lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-[440px] xl:w-[480px]">
        <motion.aside
          aria-label="Demi, TSI's AI assistant"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-[520px] lg:max-w-none mx-auto"
        >
          <div className="flex items-center justify-center gap-2 mb-3 text-[14px] text-white/70">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
            </span>
            <span>
              <span className="font-semibold text-white">Demi</span> · TSI&apos;s AI assistant
            </span>
          </div>

          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 rounded-full p-1.5 bg-white/[0.09] backdrop-blur-md border border-white/20 focus-within:border-gold/70 transition-colors shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
          >
            <span
              aria-hidden
              className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center bg-gradient-to-br from-gold-300 via-gold to-gold-600 text-navy shadow-glow-gold"
            >
              <Sparkles size={18} strokeWidth={2.2} />
            </span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              placeholder="Ask Demi anything about TSI…"
              aria-label="Message Demi"
              className="flex-1 min-w-0 bg-transparent px-2 text-[16px] text-white placeholder:text-white/55 focus:outline-none"
            />
            <button
              type="submit"
              disabled={input.trim() === ''}
              aria-label="Send message"
              className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-white text-navy transition-all hover:bg-gold disabled:bg-white/15 disabled:text-white/40"
            >
              <ArrowUp size={18} strokeWidth={2.4} />
            </button>
          </form>

          <div className="mt-3.5 flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => ask(s)}
                className="text-[14px] text-white/80 rounded-full px-3 py-1 border border-white/20 bg-white/[0.04] hover:border-gold hover:text-gold transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </motion.aside>
      </div>
    )
  }

  // ── Panel geometry ──
  // Desktop: a floating card inside the hero, never taller than the visible screen below the site header, so the
  // whole chat (header, messages, message box) is always in view. Phones: in the page flow; maximized = full screen.
  const transition = dragging
    ? 'none'
    : `width 0.45s ${EASE}, height 0.45s ${EASE}, top 0.45s ${EASE}, right 0.45s ${EASE}`
  const fitHeight = `min(calc(100% - ${GAP * 2}px), calc(100dvh - ${SITE_HEADER + GAP * 2}px))`
  let panelStyle: MotionStyle | undefined
  if (desktop) {
    if (mode === 'open') panelStyle = { top: GAP, right: GAP, width: currentWidth, height: fitHeight, transition }
    else if (mode === 'max')
      panelStyle = { top: GAP, right: GAP, width: `calc(100% - ${GAP * 2}px)`, height: fitHeight, transition }
    else panelStyle = { top: 'calc(100% - 96px)', right: 28, width: 320, height: 64, transition }
  }
  const textClass = TEXT_SIZES.find((_, i) => i === sizeIndex)?.cls ?? 'text-[15px]'
  const last = messages[messages.length - 1]
  const showFollowUps = !loading && last?.role === 'assistant'
  const lastQuestion = [...messages].reverse().find((m) => m.role === 'user')?.content
  const wide = mode === 'max' && desktop

  return (
    <motion.aside
      ref={panelRef}
      aria-label="Demi, TSI's AI assistant"
      initial={{ opacity: 0, x: desktop ? 40 : 0, y: desktop ? 0 : 12 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={panelStyle ?? {}}
      className={cn(
        'z-30 flex flex-col overflow-hidden text-left rounded-[22px] bg-[#f4f6fb]',
        'ring-1 ring-white/50 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65),0_10px_30px_-10px_rgba(0,0,0,0.35)]',
        desktop
          ? 'absolute'
          : cn(
              'relative mx-4 sm:mx-6 mb-10',
              mode === 'open' && 'h-[min(600px,82dvh)]',
              mode === 'min' && 'h-16',
              mode === 'max' && 'fixed inset-0 m-0 rounded-none z-[70] h-auto',
            ),
      )}
    >
      {/* Resize handle (left edge, docked panel on desktop only) */}
      {desktop && mode === 'open' && (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize Demi's panel"
          aria-valuenow={currentWidth}
          aria-valuemin={MIN_WIDTH}
          tabIndex={0}
          onPointerDown={startDrag}
          onDoubleClick={() => setWidth(null)}
          onKeyDown={onHandleKey}
          title="Drag to resize · double-click to reset"
          className="group absolute left-0 top-[72px] bottom-0 w-3 z-10 cursor-ew-resize focus:outline-none"
        >
          <span
            className={cn(
              'absolute left-1 top-1/2 -translate-y-1/2 h-12 w-1 rounded-full transition-colors',
              dragging ? 'bg-gold' : 'bg-[#c7cfdd] group-hover:bg-gold group-focus-visible:bg-gold',
            )}
          />
        </div>
      )}

      {mode === 'min' ? (
        /* ── Minimized tab ── */
        <div className="flex items-center gap-2 h-full pl-3 pr-2 bg-gradient-to-r from-[#0b1f44] to-[#173c75]">
          <button
            type="button"
            onClick={() => setMode('open')}
            className="flex flex-1 min-w-0 items-center gap-3 text-left"
            aria-label="Restore Demi"
          >
            <span className="relative w-9 h-9 rounded-full shrink-0 flex items-center justify-center bg-gradient-to-br from-gold-300 via-gold to-gold-600 text-navy">
              <Sparkles size={15} strokeWidth={2.3} />
              {unread && (
                <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#0b1f44] animate-pulse" />
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-[14.5px] font-semibold text-white">Demi</span>
              <span className="block text-[12.5px] text-white/60 truncate">
                {loading ? 'Thinking…' : unread ? 'New reply — click to open' : 'Chat minimized'}
              </span>
            </span>
          </button>
          <HeaderButton label="Restore" onClick={() => setMode('open')}>
            <Maximize2 size={14} />
          </HeaderButton>
          <HeaderButton label="Close and delete chat" onClick={close} danger>
            <X size={15} />
          </HeaderButton>
        </div>
      ) : (
        <>
          {/* ── Header ── */}
          <div className="relative flex items-center gap-3 pl-4 pr-2.5 py-3 bg-gradient-to-r from-[#0b1f44] via-[#11295a] to-[#173c75]">
            <span className="relative w-10 h-10 rounded-full shrink-0 flex items-center justify-center bg-gradient-to-br from-gold-300 via-gold to-gold-600 text-navy shadow-[0_0_0_4px_rgba(200,169,81,0.18)]">
              <Sparkles size={17} strokeWidth={2.3} />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#0b1f44]" />
            </span>
            <div className="flex-1 min-w-0 leading-tight">
              <p className="text-[15.5px] font-semibold text-white truncate">Demi</p>
              <p className="text-[12.5px] text-white/60 truncate">
                {loading ? 'Typing…' : 'TSI\u2019s AI assistant'}
              </p>
            </div>
            <div className="flex items-center gap-0.5">
              <HeaderButton
                label={TEXT_SIZES[(sizeIndex + 1) % TEXT_SIZES.length]?.label ?? 'Text size'}
                onClick={() => setSizeIndex((i) => (i + 1) % TEXT_SIZES.length)}
              >
                <Type size={14} />
              </HeaderButton>
              <HeaderButton label="New chat" onClick={newChat}>
                <RotateCcw size={14} />
              </HeaderButton>
              <span aria-hidden className="w-px h-5 bg-white/15 mx-1" />
              <HeaderButton label="Minimize" onClick={() => setMode('min')}>
                <Minus size={15} />
              </HeaderButton>
              <HeaderButton
                label={mode === 'max' ? 'Restore size' : 'Maximize'}
                onClick={() => setMode(mode === 'max' ? 'open' : 'max')}
              >
                {mode === 'max' ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </HeaderButton>
              <HeaderButton label="Close and delete chat" onClick={close} danger>
                <X size={15} />
              </HeaderButton>
            </div>
            {/* Gold hairline under the header */}
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-gold-600 via-gold-300 to-gold-600" />
          </div>

          {/* ── Conversation ── */}
          <div ref={scrollRef} className="relative flex-1 min-h-0 overflow-y-auto demi-scroll-light">
            <div className={cn('px-4 py-5', wide && 'max-w-[820px] mx-auto')}>
              {messages.length === 0 && !loading ? (
                <div className="pt-4 pb-2 text-center">
                  <span className="mx-auto mb-4 w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#0b1f44] to-[#1d4688] text-gold-300 shadow-[0_12px_28px_-10px_rgba(11,31,68,0.6)]">
                    <Sparkles size={24} strokeWidth={2.2} />
                  </span>
                  <p className="text-[19px] font-semibold text-[#0b1f44]">How can I help you today?</p>
                  <p className="mt-1.5 text-[14px] text-[#6b7891] max-w-[320px] mx-auto">
                    Ask about TSI&apos;s services, products, industries, leadership, offices or careers.
                  </p>
                  <div className="mt-5 grid gap-2">
                    {WELCOME_TOPICS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => ask(s)}
                        className="group flex items-center justify-between gap-3 text-[14px] text-[#24324a] text-left rounded-xl px-4 py-3 bg-white border border-[#e3e8f1] shadow-[0_1px_3px_rgba(15,35,75,0.06)] hover:border-gold hover:shadow-[0_6px_16px_-8px_rgba(154,122,31,0.45)] transition-all"
                      >
                        {s}
                        <ArrowUp size={14} className="rotate-45 text-[#b3bccb] group-hover:text-gold transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <DemiMessages messages={messages} loading={loading} tone="card" textClass={textClass} />
                  <AnimatePresence>
                    {showFollowUps && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 pl-10"
                      >
                        <p className="mb-2 text-[11.5px] font-semibold uppercase tracking-[1px] text-[#94a0b4]">
                          Suggested
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {FOLLOW_UPS.filter((f) => f !== lastQuestion).map((f) => (
                            <button
                              key={f}
                              type="button"
                              onClick={() => ask(f)}
                              className="text-[13px] font-medium text-[#8a6d1a] rounded-full px-3 py-1.5 bg-[#fbf5e4] border border-[#eedfb3] hover:bg-[#f6eacb] hover:border-gold transition-colors"
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </div>
          </div>

          {/* ── Composer ── */}
          <form onSubmit={onSubmit} className="px-3.5 pt-3 pb-3 bg-white border-t border-[#e6ebf3]">
            <div className={cn(wide && 'max-w-[820px] mx-auto')}>
              <div className="flex items-end gap-2 rounded-2xl bg-[#f4f6fb] border border-[#dde3ed] pl-4 pr-1.5 py-1.5 focus-within:border-gold focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(200,169,81,0.15)] transition-all">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onInputKey}
                  maxLength={1000}
                  placeholder={messages.length === 0 ? 'Ask Demi anything about TSI…' : 'Ask a follow-up…'}
                  aria-label="Message Demi"
                  className="flex-1 min-w-0 resize-none bg-transparent py-1.5 text-[15px] leading-6 text-[#0b1f44] placeholder:text-[#94a0b4] focus:outline-none"
                />
                {loading ? (
                  <button
                    type="button"
                    onClick={stop}
                    aria-label="Stop answer"
                    title="Stop"
                    className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center bg-[#0b1f44] text-white hover:bg-[#173c75] transition-colors"
                  >
                    <Square size={12} fill="currentColor" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={input.trim() === ''}
                    aria-label="Send message"
                    className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center bg-gradient-to-br from-gold-300 to-gold-600 text-navy shadow-[0_6px_14px_-6px_rgba(154,122,31,0.8)] transition-all hover:brightness-105 disabled:from-[#e3e8f1] disabled:to-[#e3e8f1] disabled:text-[#a6b0c2] disabled:shadow-none"
                  >
                    <ArrowUp size={17} strokeWidth={2.4} />
                  </button>
                )}
              </div>
              <div className="mt-2 flex items-center justify-between gap-3 px-1 text-[11.5px] text-[#8a96aa]">
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <ShieldCheck size={12} className="shrink-0 text-emerald-600" />
                  <span className="truncate">Chats aren&apos;t saved · closing deletes this chat</span>
                </span>
                {input.length > 800 ? (
                  <span className={cn('shrink-0', input.length >= 1000 && 'text-red-500')}>{input.length}/1000</span>
                ) : (
                  <span className="hidden xl:inline shrink-0">Shift + Enter for a new line</span>
                )}
              </div>
            </div>
          </form>
        </>
      )}
    </motion.aside>
  )
}
