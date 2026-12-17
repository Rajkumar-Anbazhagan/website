'use client'

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Bot, ShieldCheck, Sparkles, X } from 'lucide-react'
import DemiMessages from './DemiMessages'
import { DEMI_GREETING, useDemiChat } from './useDemiChat'

const SUGGESTIONS = [
  'What AI services does TSI offer?',
  'Tell me about z/TPF modernization',
  'How can I contact TSI?',
]

/** Small floating Demi for every page except the homepage, which has the large centered box. */
export default function DemiAssistant(): JSX.Element | null {
  const pathname = usePathname()
  const { messages, loading, send } = useDemiChat()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  if (pathname === '/' || pathname.startsWith('/studio')) return null

  function submit(): void {
    if (input.trim() === '' || loading) return
    void send(input)
    setInput('')
  }

  function onSubmit(e: FormEvent): void {
    e.preventDefault()
    submit()
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>): void {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <aside aria-label="Demi, TSI&apos;s AI assistant" className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            key="demi-panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            role="dialog"
            aria-label="Demi AI Assistant"
            className="w-[min(380px,calc(100vw-2.5rem))] h-[min(540px,calc(100vh-7rem))] flex flex-col rounded-2xl bg-white shadow-card-xl border border-border overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-navy text-white">
              <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#3B6FD8] to-navy flex items-center justify-center shrink-0 ring-2 ring-gold/60">
                <Bot size={18} className="text-white" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-navy" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-semibold leading-tight">Demi</p>
                <p className="text-[13px] text-white/60 leading-tight">TSI&apos;s AI assistant</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Demi"
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              <div className="flex gap-2">
                <Sparkles size={16} className="text-gold mt-1 shrink-0" />
                <div className="rounded-2xl rounded-tl-sm bg-light border border-border px-3.5 py-2.5 text-[15px] text-slate leading-relaxed">
                  {DEMI_GREETING}
                </div>
              </div>

              {messages.length === 0 && (
                <div className="flex flex-wrap gap-2 pl-6">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => void send(s)}
                      className="text-left text-[14px] text-navy bg-white border border-border rounded-lg px-3 py-1.5 hover:border-navy hover:bg-light transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <DemiMessages messages={messages} loading={loading} />
            </div>

            {/* Input */}
            <form onSubmit={onSubmit} className="border-t border-border bg-white px-3 py-3">
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  rows={1}
                  maxLength={1000}
                  placeholder="Ask Demi anything about TSI…"
                  aria-label="Message Demi"
                  className="flex-1 resize-none max-h-24 rounded-xl border border-border px-3 py-2 text-[15px] text-navy placeholder:text-muted focus:outline-none focus:border-navy"
                />
                <button
                  type="submit"
                  disabled={loading || input.trim() === ''}
                  aria-label="Send message"
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 bg-navy text-white disabled:bg-[#C9CED6] transition-colors hover:bg-navy-700"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
              <p className="flex items-center justify-center gap-1 mt-2 text-[12px] text-muted">
                <ShieldCheck size={11} className="text-emerald-600" />
                Demi is an AI assistant and can make mistakes.
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <AnimatePresence>
        {!open && (
          <motion.button
            key="demi-launcher"
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            aria-label="Open Demi AI Assistant"
            className="flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full bg-navy text-white shadow-card-xl border border-gold/30 hover:border-gold transition-colors"
          >
            <span className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#3B6FD8] to-navy flex items-center justify-center ring-2 ring-gold/60">
              <Bot size={18} className="text-white" />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-[14.5px] font-semibold">Ask Demi</span>
              <span className="block text-[12.5px] text-white/60">TSI&apos;s AI assistant</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </aside>
  )
}
