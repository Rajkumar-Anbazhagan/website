import { upsert, log } from './client.mjs'

export async function seedHomepage() {
  log('  → Seeding homepage…')

  await upsert({
    _id: 'homepage',
    _type: 'homepage',

    // Hero
    heroHeadline: 'Where Legacy Meets the',
    heroHeadlineAccent: 'Intelligence of Tomorrow.',
    heroSubtitle: 'TSI accelerates Aviation, Banking, and Lending enterprises — modernizing core systems, engineering data pipelines, and deploying AI at the speed the market demands.',
    heroPrimaryCta:  { label: 'Explore Our Services', href: '/services' },
    heroSecondaryCta: { label: 'Talk to an Expert', href: '/contact' },
    heroStats: [
      { _key: 'hs1', value: '10', suffix: 'B+', label: 'Transactions processed annually' },
      { _key: 'hs2', value: '99', suffix: '.99%', label: 'Uptime SLA delivered' },
    ],
    heroClients: ['DELTA', 'EMIRATES', 'AER LINGUS', 'CITIBANK', 'AMEX', 'AIR NZ', 'SABRE', 'TURKISH'],
    heroCertifications: ['ISO 27001:2022', 'IATA Maturity', 'CSI Company'],

    // Trust bar
    trustBarClients: [
      'DELTA', 'EMIRATES', 'AER LINGUS', 'AIR NEW ZEALAND',
      'CITIBANK', 'AMERICAN EXPRESS', 'SABRE', 'TURKISH AIRLINES',
    ],

    // Stats
    stats: [
      { _key: 's1', value: '36', suffix: '+',    label: 'Years of z/TPF & mainframe engineering excellence' },
      { _key: 's2', value: '10', suffix: 'B+',   label: 'Transactions processed annually across TSI-supported systems' },
      { _key: 's3', value: '99', suffix: '.99%', label: 'Uptime SLA delivered to Tier-1 aviation and banking clients' },
      { _key: 's4', value: '150', suffix: '+',   label: 'Certified engineers across six global delivery locations' },
    ],

    // Difference section
    differenceHeading: 'The Rare Combination of Deep Legacy Expertise and Modern Capability.',
    differenceBody: 'TSI is the only technology partner that speaks the language of your legacy systems and writes the code of your future. Thirty-six years of mission-critical expertise — now amplified by AI, cloud, and data engineering — purpose-built for Aviation, Banking, and Lending.',
    differenceQuote: 'We do not ask you to shut down to move forward. TSI has perfected incremental modernization for systems that process millions of transactions daily — and our clients have never lost a single production hour to a TSI migration.',
    pillars: [
      { _key: 'p1', number: '01', title: 'Proprietary Depth', body: 'We built and maintain the world\'s leading tooling suite for IBM z/TPF. No one else can modernize from the inside out.' },
      { _key: 'p2', number: '02', title: 'Full-Spectrum Delivery', body: 'From Agentic AI and Data Lakehouses to Salesforce, ServiceNow, and Cloud-native — the complete transformation stack, not point solutions.' },
      { _key: 'p3', number: '03', title: 'Industry-Native Teams', body: 'Our engineers are aviation-domain practitioners who write modern code. That context compression saves months on every engagement.' },
      { _key: 'p4', number: '04', title: 'Track Record That Speaks', body: 'Delta, Emirates, Aer Lingus, Citibank, AMEX — partnerships earned through precision delivery where failure is not an option.' },
    ],

    // CTA strip
    ctaHeading: 'Interested in Our Services and Solutions?',
    ctaSubheading: 'Schedule a 30-minute briefing with a TSI practice lead — no pitch decks, just a direct conversation about your challenge.',
    ctaPrimary:  { label: 'Request a Demo', href: '/contact' },
    ctaSecondary: { label: 'Explore Services', href: '/services' },
  })

  log('  ✓ homepage seeded')
}
