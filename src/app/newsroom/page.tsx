import type { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CtaStrip from '@/components/home/CtaStrip'

export const metadata: Metadata = {
  title: 'Newsroom',
  description: 'Latest news, press releases, and announcements from TSI — TPF Software India.',
}

const PRESS_RELEASES = [
  {
    date: 'May 2026',
    category: 'Product Launch',
    title: 'TSI Launches Next-Generation z/QDC 4.0 with Real-Time AI Analytics for z/TPF Environments',
    excerpt: 'The latest release of z/QDC introduces streaming analytics connectors for Databricks and Snowflake, enabling airlines to operationalize transaction data from z/TPF systems in under 60 seconds.',
    href: '/insights/zqdc-4-launch',
  },
  {
    date: 'April 2026',
    category: 'Partnership',
    title: 'TSI Deepens Salesforce Partnership to Deliver FSC Accelerators for Aviation Finance Teams',
    excerpt: 'A new co-innovation agreement with Salesforce enables TSI to ship pre-built Financial Services Cloud connectors tailored to airline revenue management and ancillary sales workflows.',
    href: '/insights/salesforce-fsc-aviation',
  },
  {
    date: 'March 2026',
    category: 'Recognition',
    title: 'TSI Achieves ISO 27001:2022 Recertification Across All Six Global Delivery Locations',
    excerpt: 'Completing a rigorous tri-annual audit, TSI maintains its ISO 27001:2022 certification — reinforcing the enterprise-grade information security standards that Fortune 500 clients require.',
    href: '/insights/iso-recertification-2026',
  },
  {
    date: 'February 2026',
    category: 'Award',
    title: 'TSI Named "Best Aviation Technology Partner" at IATA Technology Innovation Awards 2026',
    excerpt: 'Recognised by IATA for contributions to airline digital transformation, TSI was honoured for its work deploying AI-powered irregular operations management at three major international carriers.',
    href: '/insights/iata-award-2026',
  },
  {
    date: 'January 2026',
    category: 'AI & Innovation',
    title: 'TSI Deploys Agentic AI Platform for Revenue Integrity at Leading Gulf Carrier',
    excerpt: 'A first-of-its-kind AI agent deployment automates fare basis auditing and revenue leakage detection across 14 million monthly bookings — reducing revenue loss by an estimated 1.4% of annual GDS revenue.',
    href: '/insights/agentic-ai-revenue-integrity',
  },
  {
    date: 'December 2025',
    category: 'Expansion',
    title: 'TSI Expands Lending & Fintech Practice with New Credit Intelligence Platform',
    excerpt: 'Following rapid growth in its fintech portfolio, TSI formalises a dedicated Lending & Fintech practice offering end-to-end loan origination automation, Salesforce FSC, and real-time credit analytics.',
    href: '/insights/lending-practice-launch',
  },
]

const MEDIA_COVERAGE = [
  {
    publication: 'Aviation Week',
    date: 'May 2026',
    title: 'How Legacy Airlines Are Winning the AI Race Without Replacing Their Core Systems',
    href: '/insights/beyond-the-mainframe-ai-native-aviation',
  },
  {
    publication: 'The Banker',
    date: 'March 2026',
    title: 'Mission-Critical Modernization: The Firm That Keeps Global Banks Running',
    href: '/insights/strangler-fig-banking',
  },
  {
    publication: 'CIO Magazine',
    date: 'January 2026',
    title: 'From Mainframe to Multi-Cloud: TSI\'s 36-Year Journey and What Comes Next',
    href: '/insights/responsible-ai-airlines',
  },
]

const CATEGORY_COLORS: Record<string, string> = {
  'Product Launch': 'text-blue-700 bg-blue-50 border-blue-200',
  'Partnership': 'text-purple-700 bg-purple-50 border-purple-200',
  'Recognition': 'text-green-700 bg-green-50 border-green-200',
  'Award': 'text-amber-700 bg-amber-50 border-amber-200',
  'AI & Innovation': 'text-indigo-700 bg-indigo-50 border-indigo-200',
  'Expansion': 'text-teal-700 bg-teal-50 border-teal-200',
}

export default function NewsroomPage(): JSX.Element {
  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-14 pb-16 border-b border-border">
        <div className="container-site">
          <ScrollReveal>
            <div className="section-label">Newsroom</div>
            <h1 className="text-[42px] lg:text-[52px] font-extrabold text-navy leading-[1.08] tracking-[-0.03em] mb-4 max-w-3xl">
              TSI in the News.
            </h1>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.8] max-w-2xl">
              Press releases, industry recognition, and media coverage from TPF Software India —
              the technology partner keeping the world&apos;s most demanding airlines and banks operational.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-16 bg-white">
        <div className="container-site">
          <ScrollReveal>
            <h2 className="section-title mb-8">Press Releases</h2>
          </ScrollReveal>

          <div className="space-y-4">
            {PRESS_RELEASES.map((item, i) => (
              <ScrollReveal key={item.href} delay={i * 0.06}>
                <Link
                  href={item.href}
                  className="group card-base rounded-xl p-6 flex flex-col sm:flex-row gap-5 items-start hover:shadow-md transition-shadow duration-200"
                >
                  <div className="sm:w-36 flex-shrink-0">
                    <div className="text-[12.5px] text-muted mb-2">{item.date}</div>
                    <span className={`text-[11.5px] font-bold tracking-wider uppercase border rounded px-2 py-0.5 ${CATEGORY_COLORS[item.category] ?? 'text-slate bg-light border-border'}`}>
                      {item.category}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[16px] font-bold text-navy leading-[1.4] mb-2 group-hover:text-navy/80 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[14.5px] text-muted leading-[1.7]">{item.excerpt}</p>
                    <span className="inline-block text-[13.5px] font-bold text-gold mt-3">Read more →</span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Media Coverage */}
      <section className="py-16 bg-light border-y border-border">
        <div className="container-site">
          <ScrollReveal>
            <div className="section-label">In the Press</div>
            <h2 className="section-title mb-8">Media Coverage</h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-3 gap-4">
            {MEDIA_COVERAGE.map((item, i) => (
              <ScrollReveal key={item.href} delay={i * 0.08}>
                <Link href={item.href} className="group card-base rounded-xl p-6 flex flex-col h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[12px] font-bold tracking-wider text-muted uppercase bg-white border border-border rounded px-2 py-0.5">
                      {item.publication}
                    </span>
                    <span className="text-[12px] text-muted">{item.date}</span>
                  </div>
                  <h3 className="text-[15px] font-semibold text-navy leading-[1.5] flex-1 group-hover:text-navy/80 transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-[13.5px] font-bold text-gold mt-4">Read Article →</span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Media Contact */}
      <section className="py-14 bg-white">
        <div className="container-site max-w-2xl text-center">
          <ScrollReveal>
            <h2 className="text-[26px] font-bold text-navy mb-3">Media Enquiries</h2>
            <p className="text-[15px] text-muted leading-[1.75] mb-6">
              For press interviews, analyst briefings, or product information, reach our
              communications team directly.
            </p>
            <a
              href="mailto:info@tpfsoftware.com"
              className="btn-primary inline-flex"
            >
              Contact Media Relations →
            </a>
          </ScrollReveal>
        </div>
      </section>

      <CtaStrip />
    </>
  )
}
