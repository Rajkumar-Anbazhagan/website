// ─── Sanity image reference ───────────────────────────────────────────────────
export interface SanityImage {
  _type: 'image'
  asset: { _ref: string; _type: 'reference' }
  hotspot?: { x: number; y: number; height: number; width: number }
  alt?: string
}

// ─── Site Settings (global) ───────────────────────────────────────────────────
export interface SiteSettings {
  _id: string
  title: string
  tagline: string
  description: string
  logo: SanityImage
  email: string
  phone: string
  address: string
  socialLinks: {
    linkedin?: string
    twitter?: string
    youtube?: string
    instagram?: string
  }
}

// ─── Navigation ───────────────────────────────────────────────────────────────
export interface NavItem {
  label: string
  href: string
  description?: string
  children?: NavItem[]
}

// ─── Homepage ─────────────────────────────────────────────────────────────────
export interface HomepageData {
  _id: string
  heroHeadline: string
  heroHeadlineAccent: string
  heroSubtitle: string
  heroPrimaryCta: { label: string; href: string }
  heroSecondaryCta: { label: string; href: string }
  heroStats: Array<{ value: string; suffix: string; label: string }>
  heroClients: string[]
  trustBarClients: string[]
  stats: Array<{ value: string; suffix: string; label: string }>
  differenceHeading: string
  differenceBody: string
  differenceQuote: string
  pillars: Array<{ number: string; title: string; body: string }>
  ctaHeading: string
  ctaSubheading: string
  ctaPrimary: { label: string; href: string }
  ctaSecondary: { label: string; href: string }
}

// ─── Service ──────────────────────────────────────────────────────────────────
export interface ServiceCard {
  _id: string
  title: string
  slug: { current: string }
  icon: string
  shortDescription: string
  featured: boolean
  order: number
}

export interface ServicePage extends ServiceCard {
  headline: string
  subheadline: string
  heroImage: SanityImage
  overview: string
  capabilities: Array<{ title: string; body: string }>
  outcomes: Array<{ metric: string; description: string }>
  caseStudies: Array<{
    client: string
    industry: string
    challenge: string
    result: string
  }>
  relatedServices: ServiceCard[]
}

// ─── Industry ─────────────────────────────────────────────────────────────────
export interface IndustryCard {
  _id: string
  title: string
  slug: { current: string }
  icon: string
  shortDescription: string
  clients: string[]
  order: number
}

export interface IndustryPage extends IndustryCard {
  headline: string
  subheadline: string
  heroImage: SanityImage
  overview: string
  challenges: Array<{ title: string; body: string }>
  solutions: Array<{ title: string; body: string; serviceRef?: ServiceCard }>
  stats: Array<{ value: string; label: string }>
  caseStudies: Array<{
    client: string
    challenge: string
    result: string
    metrics: string[]
  }>
}

// ─── Insight / Blog ───────────────────────────────────────────────────────────
export interface InsightCard {
  _id: string
  title: string
  slug: { current: string }
  category: string
  excerpt: string
  publishedAt: string
  readTime: number
  heroImage: SanityImage
  author: {
    name: string
    title: string
    avatar: SanityImage
  }
}

export interface InsightPage extends InsightCard {
  body: unknown[] // Portable Text blocks
  tags: string[]
  relatedInsights: InsightCard[]
}

// ─── Contact form ─────────────────────────────────────────────────────────────
export interface ContactFormData {
  name: string
  email: string
  company: string
  service: string
  message: string
}
