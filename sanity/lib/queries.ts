import { groq } from 'next-sanity'

// ─── Homepage ─────────────────────────────────────────────────────────────────
export const homepageQuery = groq`
  *[_type == "homepage"][0] {
    _id,
    heroHeadline,
    heroHeadlineAccent,
    heroSubtitle,
    heroPrimaryCta,
    heroSecondaryCta,
    heroStats,
    heroClients,
    trustBarClients,
    stats,
    differenceHeading,
    differenceBody,
    differenceQuote,
    pillars,
    ctaHeading,
    ctaSubheading,
    ctaPrimary,
    ctaSecondary,
  }
`

// ─── Services ─────────────────────────────────────────────────────────────────
export const allServicesQuery = groq`
  *[_type == "service"] | order(order asc) {
    _id,
    title,
    slug,
    icon,
    shortDescription,
    featured,
    order,
  }
`

export const serviceBySlugQuery = groq`
  *[_type == "service" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    icon,
    shortDescription,
    featured,
    headline,
    subheadline,
    heroImage { asset->, alt, hotspot },
    overview,
    capabilities,
    outcomes,
    caseStudies,
    relatedServices[]-> {
      _id, title, slug, icon, shortDescription
    }
  }
`

export const serviceStaticPathsQuery = groq`
  *[_type == "service"] { "slug": slug.current }
`

// ─── Industries ───────────────────────────────────────────────────────────────
export const allIndustriesQuery = groq`
  *[_type == "industry"] | order(order asc) {
    _id,
    title,
    slug,
    icon,
    shortDescription,
    clients,
    order,
  }
`

export const industryBySlugQuery = groq`
  *[_type == "industry" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    icon,
    shortDescription,
    clients,
    headline,
    subheadline,
    heroImage { asset->, alt, hotspot },
    overview,
    challenges,
    solutions[] {
      title,
      body,
      serviceRef-> { _id, title, slug }
    },
    stats,
    caseStudies,
  }
`

export const industryStaticPathsQuery = groq`
  *[_type == "industry"] { "slug": slug.current }
`

// ─── Insights ─────────────────────────────────────────────────────────────────
export const allInsightsQuery = groq`
  *[_type == "insight"] | order(publishedAt desc) [0...12] {
    _id,
    title,
    slug,
    category,
    excerpt,
    publishedAt,
    readTime,
    heroImage { asset->, alt },
    author { name, title, avatar { asset-> } }
  }
`

export const insightBySlugQuery = groq`
  *[_type == "insight" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    category,
    excerpt,
    publishedAt,
    readTime,
    heroImage { asset->, alt },
    author { name, title, avatar { asset-> } },
    body,
    tags,
    relatedInsights[]-> {
      _id, title, slug, category, excerpt, publishedAt
    }
  }
`

export const insightStaticPathsQuery = groq`
  *[_type == "insight"] { "slug": slug.current }
`

// ─── Site Settings ────────────────────────────────────────────────────────────
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    _id,
    title,
    tagline,
    description,
    logo { asset-> },
    email,
    phone,
    address,
    socialLinks,
  }
`
