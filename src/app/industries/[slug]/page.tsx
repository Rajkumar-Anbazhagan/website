import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { INDUSTRY_DATA } from '@/lib/industryData'
import ScrollReveal from '@/components/ui/ScrollReveal'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import CtaStrip from '@/components/home/CtaStrip'
import { ArrowRight, CheckCircle } from 'lucide-react'

interface Props { params: { slug: string } }

export function generateStaticParams(): Array<{ slug: string }> {
  return Object.keys(INDUSTRY_DATA).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const data = INDUSTRY_DATA[params.slug]
  if (data == null) return {}
  return {
    title: `${data.title} Technology Services`,
    description: data.subheadline,
    openGraph: { title: `${data.title} | TSI`, description: data.subheadline },
  }
}

export default function IndustryPage({ params }: Props): JSX.Element {
  const data = INDUSTRY_DATA[params.slug]
  if (data == null) notFound()

  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-12 pb-16 border-b border-border">
        <div className="container-site">
          <ScrollReveal>
            <Link href="/industries" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-muted hover:text-navy mb-6 transition-colors">
              ← All Industries
            </Link>
            <div className="text-[40px] mb-3">{data.icon}</div>
            <div className="section-label">Industry</div>
            <h1 className="text-[38px] lg:text-[46px] font-extrabold text-navy leading-[1.1] tracking-[-0.03em] mb-4 max-w-3xl">
              {data.headline}
            </h1>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.8] mb-8 max-w-2xl">{data.subheadline}</p>
            <div className="flex flex-wrap gap-2">
              {data.clients.map((c) => (
                <span key={c} className="text-[12px] font-bold text-navy bg-light border border-border rounded px-2.5 py-1 tracking-[0.4px] uppercase">
                  {c}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-light border-b border-border">
        <div className="container-site">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {data.stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.08}>
                <div className="bg-navy rounded-xl p-6 text-center">
                  <div className="text-[34px] font-extrabold text-gold leading-none mb-1.5">
                    <AnimatedCounter value={stat.value.replace(/[^0-9.]/g, '')} suffix={stat.value.replace(/[0-9.]/g, '')} suffixClassName="text-gold/70" />
                  </div>
                  <p className="text-[13px] text-white/70 leading-snug">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-white">
        <div className="container-site max-w-3xl">
          <ScrollReveal>
            <div className="section-label">The Landscape</div>
            <h2 className="section-title mb-4">Why This Industry Demands More</h2>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.85]">{data.overview}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-16 bg-light border-y border-border">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">The Challenges</div>
            <h2 className="section-title">What Keeps Your CTO Up at Night</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {data.challenges.map((ch, i) => (
              <ScrollReveal key={ch.title} delay={i * 0.07}>
                <div className="bg-white border border-border rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 min-w-[28px] bg-gold/10 border border-gold/25 rounded-md flex items-center justify-center mt-0.5">
                      <span className="text-gold text-[15px]">!</span>
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-navy mb-1.5">{ch.title}</h3>
                      <p className="text-[14.5px] text-muted leading-[1.65]">{ch.body}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TSI Solutions */}
      <section className="py-16 bg-white">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">TSI Solutions</div>
            <h2 className="section-title">How We Solve It</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {data.solutions.map((sol, i) => (
              <ScrollReveal key={sol.title} delay={i * 0.07}>
                <Link href={`/services/${sol.serviceSlug}`} className="group card-base rounded-xl p-6 flex gap-4 items-start h-full">
                  <span className="text-[28px] flex-shrink-0">{sol.serviceIcon}</span>
                  <div className="flex-1">
                    <h3 className="text-[15px] font-bold text-navy mb-1.5 group-hover:text-navy/80">{sol.title}</h3>
                    <p className="text-[14.5px] text-muted leading-[1.65] mb-3">{sol.body}</p>
                    <div className="flex items-center gap-1 text-[13.5px] font-bold text-gold">
                      View Practice <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-light border-y border-border">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">Client Impact</div>
            <h2 className="section-title">Results That Define the Partnership</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {data.caseStudies.map((cs, i) => (
              <ScrollReveal key={cs.client} delay={i * 0.1}>
                <div className="bg-white border border-border rounded-xl overflow-hidden h-full">
                  <div className="h-1.5 bg-navy" />
                  <div className="p-6">
                    <div className="text-[16px] font-bold text-navy mb-1">{cs.client}</div>
                    <div className="mb-4">
                      <div className="text-[12px] font-bold tracking-wider text-muted uppercase mb-1">Challenge</div>
                      <p className="text-[14.5px] text-slate leading-relaxed">{cs.challenge}</p>
                    </div>
                    <div className="bg-light rounded-lg p-3 mb-4">
                      <div className="text-[12px] font-bold tracking-wider text-gold uppercase mb-1">Result</div>
                      <p className="text-[14.5px] text-navy font-medium leading-relaxed">{cs.result}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cs.metrics.map((m) => (
                        <div key={m} className="flex items-center gap-1 text-[12.5px] text-muted">
                          <CheckCircle size={11} className="text-gold" />{m}
                        </div>
                      ))}
                    </div>
                  </div>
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
