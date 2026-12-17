import Link from 'next/link'
import ScrollReveal from '@/components/ui/ScrollReveal'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import CtaStrip from '@/components/home/CtaStrip'
import { ArrowRight, CheckCircle, Bot, Database, BarChart3, Code2, CheckSquare, Cloud, Layers, Settings2, Cpu } from 'lucide-react'

const SERVICE_ICONS: Record<string, React.ElementType> = {
  'ai-generative-ai':    Bot,
  'data-engineering':    Database,
  'data-analytics':      BarChart3,
  'app-modernization':   Code2,
  'quality-engineering': CheckSquare,
  'cloud-infrastructure':Cloud,
  'salesforce':          Layers,
  'servicenow':          Settings2,
  'tpf-modernization':   Cpu,
}

export interface Capability { title: string; body: string }
export interface Outcome { metric: string; description: string }
export interface CaseStudy { client: string; industry: string; challenge: string; result: string }
export interface RelatedService { title: string; slug: string; icon: string }

export interface ServicePageData {
  icon: string
  title: string
  headline: string
  subheadline: string
  overview: string
  capabilities: Capability[]
  outcomes: Outcome[]
  caseStudies: CaseStudy[]
  relatedServices: RelatedService[]
}

export default function ServicePageTemplate({ data, slug }: { data: ServicePageData; slug?: string }): JSX.Element {
  const HeroIcon = (slug != null ? SERVICE_ICONS[slug] : null) ?? Bot
  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-12 pb-16 border-b border-border">
        <div className="container-site">
          <ScrollReveal>
            <Link href="/services" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-muted hover:text-navy mb-6 transition-colors">
              ← All Services
            </Link>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-navy/8 flex items-center justify-center mb-4">
                  <HeroIcon size={28} className="text-navy" />
                </div>
                <div className="section-label">TSI Service</div>
                <h1 className="text-[38px] lg:text-[46px] font-extrabold text-navy leading-[1.1] tracking-[-0.03em] mb-4">
                  {data.headline}
                </h1>
                <div className="gold-bar" />
                <p className="text-[16px] text-muted leading-[1.8] mb-7">{data.subheadline}</p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary">Get a Briefing →</Link>
                  <Link href="/insights" className="btn-secondary">Read Our Insights</Link>
                </div>
              </div>
              <div className="bg-light border border-border rounded-2xl p-7">
                <div className="text-[12.5px] font-bold tracking-[1.5px] text-muted uppercase mb-4">Proven Outcomes</div>
                <div className="grid grid-cols-2 gap-3">
                  {data.outcomes.slice(0, 4).map((o) => (
                    <div key={o.metric} className="bg-white border border-border rounded-xl p-4">
                      <div className="text-[28px] font-extrabold text-navy leading-none mb-1">
                        <AnimatedCounter value={o.metric.replace(/[^0-9.]/g, '')} suffix={o.metric.replace(/[0-9.]/g, '')} suffixClassName="text-gold" />
                      </div>
                      <div className="text-[12.5px] text-muted leading-snug">{o.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-white">
        <div className="container-site max-w-3xl">
          <ScrollReveal>
            <div className="section-label">Overview</div>
            <h2 className="section-title mb-4">What We Deliver</h2>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.85]">{data.overview}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 bg-light border-y border-border">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">What We Cover</div>
            <h2 className="section-title">Capability Areas</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.capabilities.map((cap, i) => (
              <ScrollReveal key={cap.title} delay={i * 0.06}>
                <div className="bg-white border border-border rounded-xl p-6 h-full hover:border-navy/30 hover:shadow-card transition-all duration-200">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle size={16} className="text-gold flex-shrink-0" />
                    <h3 className="text-[15px] font-bold text-navy">{cap.title}</h3>
                  </div>
                  <p className="text-[14.5px] text-muted leading-[1.65]">{cap.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      {data.caseStudies.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container-site">
            <ScrollReveal className="mb-10">
              <div className="section-label">Client Impact</div>
              <h2 className="section-title">Work That Speaks</h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 gap-5">
              {data.caseStudies.map((cs, i) => (
                <ScrollReveal key={cs.client} delay={i * 0.1}>
                  <div className="border border-border rounded-xl overflow-hidden h-full">
                    <div className="h-1.5 bg-navy" />
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="text-[16px] font-bold text-navy">{cs.client}</div>
                          <div className="text-[12.5px] text-muted uppercase tracking-wider">{cs.industry}</div>
                        </div>
                        <span className="text-[11.5px] font-bold text-amber-700 bg-gold/10 border border-gold/25 px-2.5 py-1 rounded uppercase tracking-wider">
                          Case Study
                        </span>
                      </div>
                      <div className="mb-3">
                        <div className="text-[12px] font-bold tracking-wider text-muted uppercase mb-1">Challenge</div>
                        <p className="text-[14.5px] text-slate leading-relaxed">{cs.challenge}</p>
                      </div>
                      <div className="bg-light rounded-lg p-3">
                        <div className="text-[12px] font-bold tracking-wider text-gold uppercase mb-1">Result</div>
                        <p className="text-[14.5px] text-navy font-medium leading-relaxed">{cs.result}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      {data.relatedServices.length > 0 && (
        <section className="py-16 bg-light border-t border-border">
          <div className="container-site">
            <ScrollReveal className="mb-8">
              <div className="section-label">Explore Further</div>
              <h2 className="section-title">Related Services</h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-3 gap-4">
              {data.relatedServices.map((svc, i) => (
                <ScrollReveal key={svc.slug} delay={i * 0.08}>
                  <Link href={`/services/${svc.slug}`} className="group card-base rounded-xl p-5 flex items-center gap-4">
                    <span className="text-[24px]">{svc.icon}</span>
                    <span className="text-[15px] font-semibold text-navy group-hover:text-navy/80 flex-1">{svc.title}</span>
                    <ArrowRight size={14} className="text-gold group-hover:translate-x-1 transition-transform" />
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaStrip />
    </>
  )
}
