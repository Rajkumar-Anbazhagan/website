import type { NextRequest } from 'next/server'
import { retrieve } from '@/lib/rag'

/** Reply built from the site's own content. */
export function offlineReply(question: string): { reply: string; links: Array<{ title: string; href: string }> } {
  const q = question.toLowerCase()
  if (/^(hi|hello|hey|good (morning|afternoon|evening))\b/.test(q)) {
    return {
      reply: 'Hello! Ask me about TSI services, products like z/TPFGI and z/RTF, the industries we serve, or how to get in touch.',
      links: [],
    }
  }
  const hits = retrieve(question, 3)
  const top = hits[0]
  if (top === undefined) {
    return {
      reply:
        "I don't have a specific answer for that yet. Our team can help directly — reach us at info@tpfsoftware.com or through the contact page.",
      links: [{ title: 'Contact TSI', href: '/contact' }],
    }
  }
  // Best passage from the site, trimmed to a readable length.
  const words = top.text.replace(/\n- /g, '; ').replace(/\n/g, ' ').split(/\s+/)
  const excerpt = words.length > 70 ? `${words.slice(0, 70).join(' ')}…` : words.join(' ')
  // FAQ headings are questions, so they aren't repeated in front of the answer.
  const heading = top.section !== '' && top.section !== 'Overview' && !top.section.endsWith('?') ? `${top.section}: ` : ''
  const seen = new Set<string>()
  const links = hits
    .filter((h) => !seen.has(h.url) && seen.add(h.url) !== undefined)
    .map((h) => ({ title: h.title === 'TSI FAQ' ? h.url : (h.title.split(/ [|—–-] /)[0] ?? h.title), href: h.url }))
  return { reply: `${heading}${excerpt}`, links }
}

export function sameOrigin(req: NextRequest): boolean {
  const siteUrl = process.env['NEXT_PUBLIC_SITE_URL'] ?? ''
  if (siteUrl === '') return true
  const origin = req.headers.get('origin')
  const referer = req.headers.get('referer')
  return (origin?.startsWith(siteUrl) ?? false) || (referer?.startsWith(siteUrl) ?? false)
}
