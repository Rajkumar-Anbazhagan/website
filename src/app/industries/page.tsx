import type { Metadata } from 'next'
import Link from 'next/link'
import { INDUSTRY_DATA } from '@/lib/industryData'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CtaStrip from '@/components/home/CtaStrip'
import { ArrowRight, Plane, Building2, Hotel } from 'lucide-react'

const INDUSTRY_ICONS: Record<string, React.ElementType> = {
  'aviation':            Plane,
  'banking':             Building2,
  'travel-hospitality':  Hotel,
}

function truncateWords(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text
  const cut = text.lastIndexOf(' ', maxChars)
  return text.slice(0, cut > 0 ? cut : maxChars) + '…'
}

export const metadata: Metadata = {
  title: 'Industries',
  description: 'TSI serves Aviation & Travel, Banking & Financial Services, and Travel & Hospitality — with domain-native engineering teams and 36 years of production history.',
}

const DIFFERENTIATORS = [
  { num: '01', title: 'Domain practitioners, not industry generalists', body: 'Our engineers have aviation and banking context built in — not learned during your engagement.' },
  { num: '02', title: 'Clients who cannot afford failure', body: 'Delta, Emirates, Citibank, AMEX — these are not reference accounts. They are partnerships built on consistent delivery.' },
  { num: '03', title: 'Regulatory compliance as a baseline', body: 'IATA, PCI-DSS, SOC 2, BCBS 239 — we design for your compliance environment from the architecture stage.' },
]

export default function IndustriesPage(): JSX.Element {
  const industries = Object.entries(INDUSTRY_DATA)

  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-12 pb-16 border-b border-border">
        <div className="container-site">
          <ScrollReveal>
            <div className="section-label">Industries</div>
            <h1 className="section-title mb-3">
              Three Industries. Thirty-Six Years. No Generalists.
            </h1>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.8] max-w-2xl">
              TSI does not serve every industry. We serve the industries where technology failure is measured in
              delayed flights, failed transactions, and regulatory consequences — and where our depth matters.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Industry cards */}
      <section className="py-16 bg-white">
        <div className="container-site">
          <div className="grid sm:grid-cols-3 gap-6">
            {industries.map(([slug, ind], i) => (
              <ScrollReveal key={slug} delay={i * 0.1}>
                <Link href={`/industries/${slug}`} className="group card-base rounded-xl overflow-hidden flex flex-col h-full">
                  <div className="h-1.5 bg-navy group-hover:bg-gold transition-colors duration-300" />
                  <div className="p-8 flex flex-col flex-1">
                    <div className="w-12 h-12 rounded-xl bg-navy/8 flex items-center justify-center mb-5">
                      {(() => { const Icon = INDUSTRY_ICONS[slug] ?? Plane; return <Icon size={22} className="text-navy" /> })()}
                    </div>
                    <h2 className="text-[18px] font-bold text-navy mb-3 group-hover:text-navy/80">{ind.title}</h2>
                    <p className="text-[15px] text-muted leading-[1.7] mb-6 flex-1">{truncateWords(ind.overview, 200)}</p>

                    {/* Client chips */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {ind.clients.slice(0, 4).map((c) => (
                        <span key={c} className="text-[11.5px] font-bold tracking-wider text-muted uppercase bg-light border border-border rounded px-2 py-1">
                          {c}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {ind.stats.slice(0, 2).map((stat) => (
                        <div key={stat.label} className="bg-light rounded-lg p-3 text-center">
                          <div className="text-[20px] font-extrabold text-navy">{stat.value}</div>
                          <div className="text-[12px] text-muted leading-tight mt-0.5">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 text-[14.5px] font-bold text-navy border-t border-border pt-4">
                      Explore {ind.title.split(' ')[0]}
                      <ArrowRight size={13} className="text-gold group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-16 bg-light border-y border-border">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">Why Industry Focus Matters</div>
            <h2 className="section-title">What Makes TSI Different in These Markets</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-5">
            {DIFFERENTIATORS.map((d, i) => (
              <ScrollReveal key={d.num} delay={i * 0.08}>
                <div className="bg-white border border-border rounded-xl p-6">
                  <div className="w-8 h-8 bg-navy rounded-md flex items-center justify-center text-gold text-[13.5px] font-black mb-4">
                    {d.num}
                  </div>
                  <h3 className="text-[15px] font-bold text-navy mb-2">{d.title}</h3>
                  <p className="text-[14.5px] text-muted leading-[1.65]">{d.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip />
    </>
  )
}
