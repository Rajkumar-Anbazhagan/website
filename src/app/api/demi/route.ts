import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { offlineReply, sameOrigin } from '@/lib/demiFallback'
import { askDemi, demiConfigured, displayText, DemiUnavailableError, endDemi } from '@/lib/demiClient'

/**
 * Typed questions to Demi. The browser calls this route; this route talks to the Demi platform with the
 * secret key (see src/lib/demiClient.ts). If Demi isn't configured or reachable, visitors get an answer
 * built from the site's own content instead of an error.
 *
 * Nothing is kept: the browser holds the conversation in memory only, and DELETE ends it, deleting the transcript on
 * Demi (sent when the visitor closes the chat, starts a new one or leaves the page).
 */

const RequestSchema = z.object({
  sessionId: z.string().uuid(),
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1).max(2000),
      }),
    )
    .min(1)
    .max(20),
})

/** Whether the Demi platform is connected (otherwise answers come straight from the site index). */
export function GET(): NextResponse {
  return NextResponse.json({ demi: demiConfigured() })
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  if (!(req.headers.get('content-type') ?? '').includes('application/json')) {
    return NextResponse.json({ error: 'Unsupported Media Type' }, { status: 415 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const parsed = RequestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 422 })
  }

  const { messages, sessionId } = parsed.data
  const last = messages[messages.length - 1]
  if (last === undefined || last.role !== 'user') {
    return NextResponse.json({ error: 'Last message must be from the user' }, { status: 422 })
  }

  if (demiConfigured()) {
    try {
      const answer = await askDemi(sessionId, last.content)
      return NextResponse.json({ reply: displayText(answer.reply), links: [], source: 'demi' })
    } catch (error) {
      console.error('[demi]', error instanceof DemiUnavailableError ? error.message : error)
    }
  }

  return NextResponse.json({ ...offlineReply(last.content), source: 'site' })
}

const EndSchema = z.object({ sessionId: z.string().uuid() })

/** Ends a conversation and deletes its transcript on Demi. */
export async function DELETE(req: NextRequest): Promise<NextResponse> {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  const parsed = EndSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 422 })
  }
  if (demiConfigured()) await endDemi(parsed.data.sessionId)
  return NextResponse.json({ ended: true })
}
