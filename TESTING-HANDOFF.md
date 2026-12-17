# Unit testing handoff: Demi, TSI's AI assistant

This guide is for whoever writes the unit tests for the Demi chat and its knowledge search (RAG).
The project has **no test framework yet**. Setting one up is the first task.

## 1. Set up the project

You need Node.js 18 or newer.

```powershell
npm ci --legacy-peer-deps
copy .env.example .env.local
npm run dev
```

The site runs at http://localhost:3000.

**Demi key:** leave `DEMI_API_KEY` empty in `.env.local`. The chat still works without it, answering straight from the
site index. You don't need the Demi platform, or anyone's key, to test. Never commit `.env.local`.

`--legacy-peer-deps` is required, because a plain `npm ci` fails on a peer-dependency conflict.

## 2. Add the test framework (suggested: Vitest)

```powershell
npm i -D --legacy-peer-deps vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

- Add `"test": "vitest run"` and `"test:watch": "vitest"` to the `scripts` in `package.json`.
- Create `vitest.config.ts` with the `@` alias pointing to `./src` (as in `tsconfig.json`) and `environment: 'jsdom'`
  for component tests.
- Put tests next to the code, e.g. `src/lib/rag.test.ts`.

## 3. What to test

The files below are the Demi feature. The other modified pages only had font sizes changed, so they need no unit
tests.

### `src/lib/rag.ts`: knowledge search (highest priority)

`tokenize(text)` and `retrieve(query, limit, perPage)` search `src/data/ragIndex.json`.

- `tokenize`: lowercases, drops stopwords ("the", "tsi", "company"), and keeps names like `z/TPF` both joined and split.
- Each of these returns a passage from the expected page:

  | Question | Expected page |
  |---|---|
  | "Who is the managing director?" | leadership on `/about` or the FAQ |
  | "Where are your offices?" | `/contact` or the FAQ |
  | "When was TSI founded?" | `/about` (1986) |
  | "Are you hiring?" | `/careers` |
  | "Who owns TSI?" | Constellation / CSI passage |
  | "What is z/RTF?" | `/products/zrtf` |

- Off-topic questions ("What's the weather in Paris?", "capital of France") return **no** hits (score below
  `MIN_SCORE`).
- `limit` caps the number of hits. `perPage` caps hits from one page.
- Legal pages (`/privacy`, `/terms`, `/cookies`) rank low unless the question mentions privacy, cookies or terms.

### `src/lib/demiFallback.ts`: answers without Demi

- `offlineReply(question)` answers greetings ('hi', 'hello') with a welcome line.
- For a real question it returns the best passage trimmed to 70 words (prefixed with its section heading unless the
  heading is 'Overview' or a question) and de-duplicated links.
- When nothing matches it points to info@tpfsoftware.com, with a 'Contact TSI' link to `/contact`.
- `sameOrigin(req)` compares the `Origin` or `Referer` header with `NEXT_PUBLIC_SITE_URL`. If that variable isn't set it
  allows every request (local development). Build a `NextRequest` with headers to test it.

### `src/lib/demiKnowledge.ts`

- `searchForDemi(query)` returns JSON with `passages` (each with `page`, `page_title`, `section`, `text`).
- With no match it falls back to the overview passages and includes a `note`.

### `src/lib/demiClient.ts`: talks to the Demi platform (mock `fetch`)

Mock `global.fetch` and never call a real server. Set `DEMI_API_URL` / `DEMI_API_KEY` in the test.

- `demiConfigured()` is false when the URL or key is empty.
- `displayText(reply)` removes the `---` separator lines Demi puts before its page references, keeping the text around
  them, and trims the result.
- `askDemi` creates a session, sends the message, answers `requires_action` tool calls with `search_tsi_site`, and
  returns the reply.
- `askDemi` starts a fresh session when the server answers `missing`.
- `askDemi` throws `DemiUnavailableError` on a 401, a 429 or a timeout.
- `endDemi(visitor)` sends `DELETE /v1/sessions/<id>`. A second call does nothing.
- Privacy: sessions idle for more than 30 minutes are deleted. Use fake timers (`vi.useFakeTimers()`).

### `src/app/api/demi/route.ts`: the API route

Call `POST` / `DELETE` / `GET` with built `NextRequest`s, and mock `@/lib/demiClient`.

| Case | Expected |
|---|---|
| Wrong origin (with `NEXT_PUBLIC_SITE_URL` set) | 403 |
| Not JSON | 415 |
| Bad JSON | 400 |
| Invalid body (bad UUID, empty message, more than 20 messages, last message not from the user) | 422 |
| Demi not configured | `source: 'site'` (offline answer) |
| Demi throws | falls back to `source: 'site'` |
| `DELETE` with a valid `sessionId` | calls `endDemi`, returns `{ ended: true }` |

### `src/components/demi/useDemiChat.ts`: the chat hook

Use `renderHook`, mock `fetch`.

- `send` adds the question, sets `loading`, then adds the answer.
- `stop` aborts the request and adds "Stopped…".
- `reset` clears messages and sends `DELETE /api/demi` with `keepalive: true`.
- An answer that arrives after `reset` is ignored.
- **Nothing is stored**: after a conversation, `localStorage`, `sessionStorage` and `document.cookie` are empty.
- A `pagehide` event sends the DELETE.

### `src/components/demi/DemiMessages.tsx`: answer formatting

Render the component and check the output.

- `**bold**` renders as `<strong>`, with no raw asterisks.
- `- item` lines render as a bullet list, and `1. item` lines as a numbered list.
- `Pages: /about, /contact` lines become "Sources" chips, not body text.
- `/services/...` paths become links, and `https://tpfsoftware.com/...` links open in a new tab.

### `src/components/demi/DemiHeroBox.tsx`: the homepage chat panel (component tests)

- It starts as the bar with 4 suggestion buttons. Asking a question opens the panel.
- **Minimize** shows the small tab. **Restore** brings the panel back. **Maximize** / Esc work.
- **Close** returns to the bar and calls `reset`. **New chat** shows "How can I help you today?".
- Enter sends, and Shift+Enter adds a new line. The send button is disabled when the box is empty.
- Resize handle: the arrow keys change `aria-valuenow` and stay between 320 and 75% of the hero.

## 4. Before handing back

```powershell
npm run test
npm run type-check
npm run lint
```

Some lint and type errors already exist in older animation files (`OrbitalAnimation`, `AirplaneLogoAnimation`,
`TsiNetworkDiagram`, `OrbitalSection`, `ServicesGrid`). They aren't part of this work, so don't fix them in the test
branch.

## Rebuilding the knowledge index (only if site content changes)

With `npm run dev` running:

```powershell
npm run rag:index
```

This rewrites `src/data/ragIndex.json`. Tests that expect specific pages may need updating after a rebuild.
