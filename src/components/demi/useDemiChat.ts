'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export interface DemiLink {
  title: string
  href: string
}

export interface DemiMessage {
  role: 'user' | 'assistant'
  content: string
  links?: DemiLink[] | undefined
  /** When the message was added (ms since epoch), for the time shown under it. */
  at?: number
}

export const DEMI_GREETING =
  "Hello! I'm Demi, TSI's AI assistant. Ask me anything about TSI — our services, products, industries, leadership, offices, careers or how to get in touch."

interface ApiAnswer {
  reply?: string
  links?: DemiLink[]
  error?: string
}

export interface DemiChat {
  messages: DemiMessage[]
  loading: boolean
  send: (text: string) => Promise<void>
  /** Cancels the answer being waited for. */
  stop: () => void
  /** Ends the conversation: clears it here and deletes it on the server. */
  reset: () => void
}

/** Tells the server to delete a conversation. keepalive lets it finish while the page is closing. */
function endConversation(id: string): void {
  void fetch('/api/demi', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId: id }),
    keepalive: true,
  }).catch(() => undefined)
}

/**
 * The visitor's conversation with Demi. Nothing is stored in the browser (no cookies, local or session storage):
 * the conversation lives in memory, so reloading or leaving the page ends it, and the server is told to delete it.
 */
export function useDemiChat(): DemiChat {
  const [messages, setMessages] = useState<DemiMessage[]>([])
  const [loading, setLoading] = useState(false)
  const messagesRef = useRef<DemiMessage[]>([])
  const conversationRef = useRef<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  messagesRef.current = messages

  // Leaving or reloading the page ends the conversation on the server too.
  useEffect(() => {
    const onLeave = (): void => {
      if (conversationRef.current !== null) endConversation(conversationRef.current)
    }
    window.addEventListener('pagehide', onLeave)
    return (): void => {
      window.removeEventListener('pagehide', onLeave)
      onLeave()
    }
  }, [])

  const send = useCallback(async (text: string): Promise<void> => {
    const question = text.trim()
    if (question === '') return
    conversationRef.current ??= crypto.randomUUID()
    const conversation = conversationRef.current
    const next: DemiMessage[] = [...messagesRef.current, { role: 'user', content: question, at: Date.now() }]
    setMessages(next)
    setLoading(true)
    const controller = new AbortController()
    abortRef.current = controller
    let data: ApiAnswer
    try {
      const res = await fetch('/api/demi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: conversation,
          messages: next.slice(-20).map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      })
      data = (await res.json()) as ApiAnswer
    } catch {
      if (controller.signal.aborted) return // stopped or reset: stop() / reset() already updated the chat
      data = { error: 'Sorry, I could not connect. Please try again in a moment.' }
    }
    // A reset while waiting started a new conversation: drop this late answer.
    if (conversationRef.current !== conversation) return
    abortRef.current = null
    const content = data.reply ?? data.error ?? 'Sorry, something went wrong. Please try again.'
    setMessages((m) => [...m, { role: 'assistant', content, links: data.links, at: Date.now() }])
    setLoading(false)
  }, [])

  const stop = useCallback((): void => {
    if (abortRef.current === null) return
    abortRef.current.abort()
    abortRef.current = null
    setLoading(false)
    setMessages((m) => [...m, { role: 'assistant', content: 'Stopped. Ask again whenever you like.', at: Date.now() }])
  }, [])

  const reset = useCallback((): void => {
    abortRef.current?.abort()
    abortRef.current = null
    if (conversationRef.current !== null) endConversation(conversationRef.current)
    conversationRef.current = null
    setMessages([])
    setLoading(false)
  }, [])

  return { messages, loading, send, stop, reset }
}
