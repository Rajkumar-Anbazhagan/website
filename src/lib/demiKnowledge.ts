import { SERVICE_DATA } from '@/lib/serviceData'
import { retrieve, type RagHit } from '@/lib/rag'
import { INDUSTRY_DATA } from '@/lib/industryData'
import { PRODUCT_DATA } from '@/lib/productData'

/**
 * Knowledge Demi answers from. Built only from the site's own content so
 * answers stay consistent with what the pages say.
 */

export interface KnowledgeEntry {
  title: string
  href: string
  summary: string
  keywords: string[]
}

const OFFICES = [
  'Dublin, Ireland (Global HQ) — emea@tpfsoftware.com',
  'Bangalore, India (Engineering Centre) — india@tpfsoftware.com',
  'Atlanta, USA (Americas Office) — americas@tpfsoftware.com',
]

const STOPWORDS = new Set([
  'the', 'and', 'for', 'are', 'you', 'your', 'our', 'what', 'where', 'when', 'which', 'who', 'how',
  'does', 'tell', 'about', 'with', 'can', 'from', 'that', 'this', 'have', 'has', 'into', 'its',
  'tsi', 'offer', 'offers', 'provide', 'give', 'want', 'know', 'more', 'please', 'any', 'all',
  'their', 'them', 'they', 'out', 'not', 'but', 'get', 'like', 'help', 'need', 'some',
  'service', 'services', 'solution', 'solutions', 'work', 'company',
])

const SHORT_TERMS = new Set(['ai', 'qa', 'ml', 'bi'])

/** Extra words visitors use for each industry. */
const INDUSTRY_SYNONYMS = new Map<string, string>([
  ['aviation', 'airline airlines air flight flights airport carrier reservation'],
  ['banking', 'bank banks finance financial lending payments fintech'],
  ['travel-hospitality', 'hotel hotels hospitality travel tourism booking'],
])

/** Lowercase, split, drop stopwords and naive-stem plurals ("offices" -> "office"). */
function words(...parts: string[]): string[] {
  return parts
    .join(' ')
    .toLowerCase()
    .split(/[^a-z0-9/]+/)
    .filter((w) => (w.length > 2 || SHORT_TERMS.has(w)) && !STOPWORDS.has(w))
    .map((w) => (w.length > 4 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w))
}

export const KNOWLEDGE: KnowledgeEntry[] = [
  ...Object.entries(SERVICE_DATA).map(([slug, s]) => ({
    title: s.title,
    href: `/services/${slug}`,
    summary: s.subheadline,
    keywords: words(s.title, slug, s.capabilities.map((c) => c.title).join(' ')),
  })),
  ...Object.entries(INDUSTRY_DATA).map(([slug, i]) => ({
    title: i.title,
    href: `/industries/${slug}`,
    summary: i.subheadline,
    keywords: words(i.title, slug, INDUSTRY_SYNONYMS.get(slug) ?? '', i.challenges.map((c) => c.title).join(' ')),
  })),
  ...Object.values(PRODUCT_DATA).map((p) => ({
    title: `${p.name} — ${p.tagline}`,
    href: `/products/${p.slug}`,
    summary: p.subheadline,
    keywords: words(p.name, p.slug, p.tagline, p.features.map((f) => f.title).join(' ')),
  })),
  {
    title: 'Contact TSI',
    href: '/contact',
    summary: `Talk to a TSI practice lead. General enquiries: info@tpfsoftware.com. Offices: ${OFFICES.join('; ')}.`,
    keywords: words('contact email office offices phone call talk expert sales enquiry enquiries inquiry address location located headquarters dublin bangalore atlanta ireland india usa reach visit'),
  },
  {
    title: 'Salesforce & ServiceNow',
    href: '/contact',
    summary:
      'TSI implements Salesforce (including Financial Services Cloud) and ServiceNow as part of its complete enterprise stack, alongside AI, data and cloud-native modernization. Talk to a practice lead to discuss your platform.',
    keywords: words('salesforce fsc crm servicenow itsm itom workflow platform'),
  },
  {
    title: 'Careers at TSI',
    href: '/careers',
    summary: 'Explore open roles and life at TSI.',
    keywords: words('careers career jobs job hiring hire join openings vacancy vacancies apply internship'),
  },
  {
    title: 'About TSI',
    href: '/about',
    summary:
      'TSI (TPF Software India), a Constellation Software company, has 36+ years of mission-critical engineering for Fortune 500 airlines and banks, with 99.99% uptime.',
    keywords: words('about company who history constellation tsi tpf software years leadership'),
  },
]

/** Plain-text knowledge block for the model's system prompt. */
export function knowledgeAsText(): string {
  const services = Object.entries(SERVICE_DATA)
    .map(
      ([slug, s]) =>
        `### ${s.title} (/services/${slug})\n${s.subheadline}\nCapabilities: ${s.capabilities
          .map((c) => `${c.title} — ${c.body}`)
          .join(' | ')}\nOutcomes: ${s.outcomes.map((o) => `${o.metric} ${o.description}`).join('; ')}`,
    )
    .join('\n\n')

  const industries = Object.entries(INDUSTRY_DATA)
    .map(
      ([slug, i]) =>
        `### ${i.title} (/industries/${slug})\n${i.subheadline}\nSolutions: ${i.solutions
          .map((s) => s.title)
          .join(', ')}\nStats: ${i.stats.map((s) => `${s.value} ${s.label}`).join('; ')}`,
    )
    .join('\n\n')

  const products = Object.values(PRODUCT_DATA)
    .map(
      (p) =>
        `### ${p.name} — ${p.tagline} (/products/${p.slug})\n${p.subheadline}\nFeatures: ${p.features
          .map((f) => f.title)
          .join(', ')}`,
    )
    .join('\n\n')

  return [
    '## Company',
    'TSI (TPF Software India) is a Constellation Software company with 36+ years of mission-critical engineering for Aviation, Banking and Hospitality enterprises, including Fortune 500 airlines and banks. ISO 27001:2022 certified; IATA IT Provider. 99.99% uptime. TSI also implements Salesforce (including Financial Services Cloud) and ServiceNow.',
    `General enquiries: info@tpfsoftware.com. Offices: ${OFFICES.join('; ')}. Contact page: /contact. Careers: /careers.`,
    '## Services',
    services,
    '## Industries',
    industries,
    '## Products',
    products,
  ].join('\n\n')
}

/** Keyword search used when no AI key is configured. */
export function searchKnowledge(query: string, limit = 3): KnowledgeEntry[] {
  const q = words(query)
  if (q.length === 0) return []
  return KNOWLEDGE.map((entry) => {
    const hay = new Set(entry.keywords)
    const titleWords = words(entry.title)
    let score = 0
    for (const w of q) {
      if (hay.has(w)) score += 2
      else if (w.length >= 5 && entry.keywords.some((k) => k.length >= 5 && (k.startsWith(w) || w.startsWith(k)))) score += 1
      if (titleWords.includes(w)) score += 2
    }
    return { entry, score }
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.entry)
}

/** Detailed text for one entry, for Demi's search_tsi_site tool. */
/**
 * Result of Demi's search_tsi_site tool: the passages of the website that best match the question (RAG
 * retrieval over src/data/ragIndex.json). Demi answers only from these.
 */
export function searchForDemi(query: string): string {
  let hits = retrieve(query, 8, 3)
  let note: string | undefined
  if (hits.length === 0) {
    hits = overview()
    note =
      'Nothing on the website matches this question closely. Below is the general company overview. If it does not answer the question, say the website does not cover it and point to /contact or info@tpfsoftware.com — do not guess.'
  }
  return JSON.stringify({
    source: 'TSI website (tpfsoftware.com)',
    passages: hits.map((h) => ({ page: h.url, page_title: h.title, section: h.section, text: h.text })),
    note,
  })
}

/** The company overview passages (home and about pages), used when nothing matches. */
export function overview(): RagHit[] {
  return retrieve('TSI Constellation Software mission-critical aviation banking hospitality years', 3, 1)
}
