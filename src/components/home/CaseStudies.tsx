'use client'

import Link from 'next/link'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, TrendingUp, Shield, Zap, DollarSign, BarChart3 } from 'lucide-react'
import ScrollReveal from '@/components/ui/ScrollReveal'

interface CaseStudy {
  client: string
  sector: string
  challenge: string
  metric: string
  metricLabel: string
  metricSub: string
  detail: string
  icon: React.ElementType
  accentColor: string
  href: string
}

const CASE_STUDIES: CaseStudy[] = [
  {
    client: 'Major Gulf Carrier',
    sector: 'Aviation · AI & Operations',
    challenge: 'Mean time to resolution for system incidents was crippling ops continuity',
    metric: '65%',
    metricLabel: 'MTTR Reduction',
    metricSub: 'Average incident resolution time: 4.2h → 88 min',
    detail: 'Deployed agentic AI monitoring and automated root-cause playbooks across z/TPF and cloud layers, reducing escalations by 73%.',
    icon: Zap,
    accentColor: 'from-amber-500/20 to-amber-500/5',
    href: '/insights/responsible-ai-airlines',
  },
  {
    client: 'Tier-1 US Bank',
    sector: 'Banking · Revenue Intelligence',
    challenge: 'Revenue leakage from undetected transaction anomalies and pricing errors',
    metric: '$12M',
    metricLabel: 'Revenue Recovery',
    metricSub: 'Identified and recovered in first 9 months post-deployment',
    detail: 'Built a real-time revenue integrity platform on Databricks, processing 14M+ monthly transactions and flagging anomalies before end-of-day settlement.',
    icon: DollarSign,
    accentColor: 'from-emerald-500/20 to-emerald-500/5',
    href: '/insights/strangler-fig-banking',
  },
  {
    client: 'International Airline Alliance',
    sector: 'Aviation · Reliability Engineering',
    challenge: 'Reservation platform availability falling short of SLA commitments',
    metric: '99.9%',
    metricLabel: 'Availability Achieved',
    metricSub: 'Up from 98.2% — zero missed SLAs in 18 months',
    detail: 'Redesigned the high-availability architecture for z/TPF reservation systems with active-active failover and chaos engineering validation.',
    icon: Shield,
    accentColor: 'from-blue-500/20 to-blue-500/5',
    href: '/insights/beyond-the-mainframe-ai-native-aviation',
  },
  {
    client: 'Leading GCC Bank',
    sector: 'Banking · App Modernization',
    challenge: 'Legacy core banking system causing unplanned outages and deployment freezes',
    metric: '55%',
    metricLabel: 'Downtime Reduction',
    metricSub: '12 unplanned outages per year → 5 in first year post-migration',
    detail: 'Strangler Fig modernization of the payments core — new cloud-native layer absorbs 62% of transaction volume with zero production incidents.',
    icon: TrendingUp,
    accentColor: 'from-violet-500/20 to-violet-500/5',
    href: '/insights/strangler-fig-banking',
  },
  {
    client: 'Asia-Pacific Carrier',
    sector: 'Aviation · Data Engineering',
    challenge: 'Demand forecasting models operating on stale, fragmented data producing inaccurate revenue projections',
    metric: '35%',
    metricLabel: 'Forecast Accuracy',
    metricSub: 'Improvement in 12-month revenue forecast precision',
    detail: 'Engineered an aviation data lakehouse on Databricks ingesting 8 real-time data streams — GDS, weather, competitor fares, and ops — improving yield management by $4.2M annually.',
    icon: BarChart3,
    accentColor: 'from-cyan-500/20 to-cyan-500/5',
    href: '/insights/beyond-the-mainframe-ai-native-aviation',
  },
]

function MetricNumber({ value }: { value: string }): JSX.Element {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <span
      ref={ref}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
    >
      {value}
    </span>
  )
}

export default function CaseStudies(): JSX.Element {
  return (
    <section className="py-24 bg-[#060F22] relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-line-grid opacity-100 pointer-events-none" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(200,169,81,0.07) 0%, transparent 70%)' }}
      />

      <div className="container-site relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div>
              <div className="section-label text-gold">Proven Impact</div>
              <h2 className="text-display-lg font-extrabold text-white leading-tight tracking-tight mt-1">
                Results That Redefine What&apos;s Possible.
              </h2>
              <div className="h-[3px] w-12 bg-gold rounded-full mt-4" />
            </div>
            <p className="text-[16px] text-white/50 leading-[1.75] max-w-sm lg:text-right">
              Five metrics across aviation and banking — each representing a transformation
              TSI delivered in production, not proof-of-concept.
            </p>
          </div>
        </ScrollReveal>

        {/* Case study grid — 3+2 layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {CASE_STUDIES.slice(0, 3).map((cs, i) => (
            <CaseStudyCard key={cs.metric} cs={cs} delay={i * 0.1} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CASE_STUDIES.slice(3).map((cs, i) => (
            <CaseStudyCard key={cs.metric} cs={cs} delay={0.3 + i * 0.1} wide />
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.5}>
          <div className="mt-12 text-center">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-gold/80 hover:text-gold border border-gold/20 hover:border-gold/40 rounded-lg px-6 py-3 transition-all duration-200"
            >
              Read full case studies in Insights <ArrowRight size={14} />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

function CaseStudyCard({ cs, delay, wide }: { cs: CaseStudy; delay: number; wide?: boolean }): JSX.Element {
  const Icon = cs.icon
  return (
    <ScrollReveal delay={delay}>
      <Link
        href={cs.href}
        className={`group block relative overflow-hidden rounded-2xl border border-white/8 bg-white/3 hover:bg-white/5 hover:border-gold/25 transition-all duration-300 p-7 h-full ${wide ? 'lg:p-8' : ''}`}
      >
        {/* Gradient accent top */}
        <div className={`absolute inset-0 bg-gradient-to-br ${cs.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

        <div className="relative z-10 flex flex-col h-full">
          {/* Sector tag */}
          <div className="flex items-center justify-between mb-6">
            <span className="text-[11.5px] font-bold tracking-[1.5px] text-white/35 uppercase">
              {cs.sector}
            </span>
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-gold/30 transition-colors duration-200">
              <Icon size={14} className="text-gold/60 group-hover:text-gold transition-colors" />
            </div>
          </div>

          {/* Metric — the hero */}
          <div className="mb-4">
            <div className={`font-black text-white leading-none tracking-tight mb-1 ${wide ? 'text-[64px] lg:text-[72px]' : 'text-[58px]'}`}>
              <MetricNumber value={cs.metric} />
            </div>
            <div className="text-[14.5px] font-bold text-gold tracking-wide">{cs.metricLabel}</div>
            <div className="text-[12.5px] text-white/40 mt-1">{cs.metricSub}</div>
          </div>

          {/* Divider */}
          <div className="h-px bg-white/8 mb-4" />

          {/* Client + detail */}
          <div className="flex-1">
            <div className="text-[12.5px] font-bold text-white/50 uppercase tracking-wider mb-2">{cs.client}</div>
            <p className="text-[14.5px] text-white/55 leading-[1.7]">{cs.detail}</p>
          </div>

          {/* Link */}
          <div className="mt-5 flex items-center gap-1.5 text-[13.5px] font-bold text-gold/60 group-hover:text-gold transition-colors duration-200">
            View case study <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </ScrollReveal>
  )
}
