import { searchForDemi } from '@/lib/demiKnowledge'

/**
 * Server-side client for the Demi platform API (Demi's agent sessions).
 *
 *   POST /v1/sessions                          {agent, tools, user_ref} -> {session}
 *   POST /v1/sessions/<id>/messages      {text}  -> completed {reply} | requires_action {tool_calls}
 *   POST /v1/sessions/<id>/tool_results  {results:[{id, output, is_error}]}
 *
 * The Demi key lives only here (server env), never in the browser. The website runs its own tool
 * (search_tsi_site) when Demi asks for it, like EAIP does.
 *
 * Env: DEMI_API_URL (e.g. http://127.0.0.1:8770), DEMI_API_KEY (demi_...), DEMI_AGENT (default tsi_website).
 */

const TIMEOUT_MS = 60_000
const MAX_TOOL_ROUNDS = 4

const SITE_TOOLS = [
  {
    name: 'search_tsi_site',
    description:
      "Search the whole TSI website (services, products, industries, about, leadership, history, offices, careers, " +
      'news, insights, contact, policies). Returns the passages that best match, each with its page path. ' +
      'Use it for every question about TSI and answer only from the passages.',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'What the visitor wants to know, in a few keywords.' },
      },
      required: ['query'],
    },
    guest_ok: true,
  },
]

interface DemiToolCall {
  id: string
  name: string
  arguments: Record<string, unknown>
}

interface DemiResponse {
  status: string
  reply?: string
  detail?: string
  session?: string
  heard?: string
  tool_calls?: DemiToolCall[]
  reply_audio_wav_base64?: string
  text?: string
}

export interface DemiAnswer {
  reply: string
}

export class DemiUnavailableError extends Error {}

function config(): { url: string; key: string; agent: string } | null {
  const url = (process.env['DEMI_API_URL'] ?? '').replace(/\/+$/, '')
  const key = process.env['DEMI_API_KEY'] ?? ''
  if (url === '' || key === '') return null
  return { url, key, agent: process.env['DEMI_AGENT'] ?? 'tsi_website' }
}

export function demiConfigured(): boolean {
  return config() !== null
}

// Visitor conversation -> Demi session, in memory only. Chats are not kept: a session is deleted on Demi when the
// visitor closes the chat or leaves the page (endDemi), and any session left idle for IDLE_MS is deleted too.
const sessions = new Map<string, { sid: string; last: number }>()
const IDLE_MS = 30 * 60 * 1000

async function call(path: string, init?: { body: BodyInit; contentType: string }, method = 'POST'): Promise<DemiResponse> {
  const cfg = config()
  if (cfg === null) throw new DemiUnavailableError('Demi is not configured')
  let res: Response
  try {
    res = await fetch(`${cfg.url}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${cfg.key}`,
        ...(init !== undefined ? { 'Content-Type': init.contentType } : {}),
      },
      ...(init !== undefined ? { body: init.body } : {}),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: 'no-store',
    })
  } catch (error) {
    throw new DemiUnavailableError(`Demi did not respond: ${error instanceof Error ? error.message : String(error)}`)
  }
  const data = (await res.json().catch(() => ({ status: 'failed' }))) as DemiResponse
  if (res.status === 401) throw new DemiUnavailableError('Demi rejected the API key (DEMI_API_KEY)')
  if (res.status === 429) throw new DemiUnavailableError('Demi rate limit reached')
  return data
}

function json(obj: unknown): { body: string; contentType: string } {
  return { body: JSON.stringify(obj), contentType: 'application/json' }
}

/** Deletes a conversation's transcript on Demi. Failures are logged, never shown to the visitor. */
async function deleteSession(sid: string): Promise<void> {
  try {
    await call(`/v1/sessions/${sid}`, undefined, 'DELETE')
  } catch (error) {
    console.error('[demi] could not delete a session:', error instanceof Error ? error.message : error)
  }
}

/** Deletes sessions nobody has used for IDLE_MS (visitors who left without the page telling us). */
function sweepIdle(now: number): void {
  for (const [visitor, s] of sessions) {
    if (now - s.last > IDLE_MS) {
      sessions.delete(visitor)
      void deleteSession(s.sid)
    }
  }
}

/** Ends a visitor's conversation: forgets it here and deletes its transcript on Demi. */
export async function endDemi(visitor: string): Promise<void> {
  const known = sessions.get(visitor)
  if (known === undefined) return
  sessions.delete(visitor)
  await deleteSession(known.sid)
}

async function sessionFor(visitor: string, fresh = false): Promise<string> {
  const now = Date.now()
  sweepIdle(now)
  const known = sessions.get(visitor)
  if (known !== undefined && !fresh) {
    known.last = now
    return known.sid
  }
  if (known !== undefined) void deleteSession(known.sid)
  const cfg = config()
  if (cfg === null) throw new DemiUnavailableError('Demi is not configured')
  const out = await call('/v1/sessions', json({ agent: cfg.agent, tools: SITE_TOOLS, user_ref: visitor }))
  if (out.status !== 'ok' || out.session === undefined) {
    throw new DemiUnavailableError(`Could not start a Demi session: ${out.status} ${out.detail ?? ''}`)
  }
  if (sessions.size > 5000) {
    for (const s of sessions.values()) void deleteSession(s.sid)
    sessions.clear()
  }
  sessions.set(visitor, { sid: out.session, last: now })
  return out.session
}

function runTool(c: DemiToolCall): { id: string; output: string; is_error?: boolean } {
  if (c.name === 'search_tsi_site') {
    const query = typeof c.arguments['query'] === 'string' ? c.arguments['query'] : ''
    return { id: c.id, output: searchForDemi(query) }
  }
  return { id: c.id, output: `Unknown tool ${c.name}`, is_error: true }
}

/** Answers Demi's tool calls until it completes; returns Demi's reply text. */
async function finish(sid: string, first: DemiResponse): Promise<string> {
  let out = first
  for (let round = 0; out.status === 'requires_action' && round < MAX_TOOL_ROUNDS; round++) {
    const results = (out.tool_calls ?? []).map(runTool)
    out = await call(`/v1/sessions/${sid}/tool_results`, json({ results }))
  }
  if (out.status !== 'completed' || out.reply === undefined) {
    throw new DemiUnavailableError(`Demi did not complete: ${out.status} ${out.detail ?? ''}`)
  }
  return out.reply
}

/** Sends a visitor's message to Demi and returns Demi's reply. */
export async function askDemi(visitor: string, text: string): Promise<DemiAnswer> {
  let sid = await sessionFor(visitor)
  const path = (s: string): string => `/v1/sessions/${s}/messages`
  let out = await call(path(sid), json({ text }))
  if (out.status === 'missing') {
    sid = await sessionFor(visitor, true)
    out = await call(path(sid), json({ text }))
  }
  const reply = await finish(sid, out)
  return { reply }
}

/** Demi puts screen-only details below a line containing only ---. */
export function displayText(reply: string): string {
  return reply.replace(/\n\s*---\s*\n/g, '\n\n').replace(/\n\s*---\s*$/g, '').trim()
}
