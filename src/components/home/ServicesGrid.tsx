import dynamic from 'next/dynamic'
import Link from 'next/link'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { cn } from '@/lib/utils'
import { ArrowRight, Bot, Database, BarChart3, Code2, CheckSquare, Cloud, Cpu } from 'lucide-react'

const TsiNetworkDiagram = dynamic(() => import('./TsiNetworkDiagram'), { ssr: false })

const SERVICES = [
  { num: '01', Icon: Bot,         title: 'AI & Generative AI',      href: '/services/ai-generative-ai',    desc: 'Agentic workflows, LLM integration, and AI-powered operations purpose-built for aviation and financial services.', accent: '#F4821F', featured: false },
  { num: '02', Icon: Database,    title: 'Data Engineering',         href: '/services/data-engineering',    desc: 'Modern lakehouse on Databricks, Snowflake & dbt — built for complex transaction data schemas at enterprise scale.', accent: '#1B75BC', featured: false },
  { num: '03', Icon: BarChart3,   title: 'Data & Analytics',         href: '/services/data-analytics',      desc: 'Operational BI to predictive analytics — turning transaction volume into competitive intelligence.', accent: '#FBB040', featured: false },
  { num: '04', Icon: Code2,       title: 'App Dev & Modernization',  href: '/services/app-modernization',   desc: 'Strangler-fig modernization for systems that cannot afford downtime. Java, .NET, React, cloud-native APIs.', accent: '#F4821F', featured: false },
  { num: '05', Icon: CheckSquare, title: 'Quality Engineering',      href: '/services/quality-engineering', desc: 'Shift-left QA, automated regression, performance engineering, and proprietary TPF test automation via z/RTF.', accent: '#1B75BC', featured: false },
  { num: '06', Icon: Cloud,       title: 'Cloud & Infrastructure',   href: '/services/cloud-infrastructure',desc: 'Multi-cloud strategy, TPF-to-cloud migration, FinOps, and platform engineering on AWS, Azure & GCP.', accent: '#FBB040', featured: false },
  { num: '07', Icon: Cpu,         title: 'TPF Modernization',        href: '/services/tpf-modernization',   desc: "The world's deepest TPF tooling and services. Modernize, extend, and surround your TPF core without disruption.", accent: '#FBB040', featured: true },
]

export default function ServicesGrid(): JSX.Element {
  return (
    <section className="bg-[#06101e]">

      {/* ── Header: text left, network diagram right ── */}
      <div className="grid lg:grid-cols-2 min-h-[540px]">

        <div className="flex items-center px-8 sm:px-12 lg:px-16 py-16 lg:py-20">
          <ScrollReveal>
            <div className="text-[12.5px] font-bold tracking-[2px] text-gold uppercase mb-5">
              Enterprise Technology Core
            </div>
            <h2 className="text-[36px] lg:text-[46px] font-extrabold text-white leading-[1.1] tracking-tight mb-6">
              Seven Practice Areas.<br />
              <span className="text-gold">One Connected Platform.</span>
            </h2>
            <p className="text-[16px] text-white/55 leading-[1.8] mb-8 max-w-[420px]">
              TSI's capabilities orbit a single mission — moving your enterprise forward without the risk of standing still.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-white border border-white/20 hover:border-gold hover:text-gold rounded-lg px-6 py-3 transition-colors duration-200"
            >
              Explore All Services <ArrowRight size={14} />
            </Link>
          </ScrollReveal>
        </div>

        <div className="relative min-h-[400px] lg:min-h-0 flex items-center">
          <TsiNetworkDiagram />
        </div>
      </div>

      {/* ── Service cards ── */}
      <div className="px-8 sm:px-12 lg:px-16 pb-20 pt-2">

        {/* First 6 in 2-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {SERVICES.filter(s => !s.featured).map((svc, i) => (
            <ScrollReveal key={svc.href} delay={i * 0.05}>
              <Link
                href={svc.href}
                className="group flex flex-col h-full p-7 rounded-xl border border-white/8 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/15 transition-all duration-200"
                style={{ borderLeftColor: svc.accent + '55', borderLeftWidth: '3px' }}
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                    style={{ background: svc.accent + '18', border: `1px solid ${svc.accent}44` }}
                  >
                    <svc.Icon size={18} strokeWidth={1.75} style={{ color: svc.accent }} />
                  </div>
                  <span className="text-[12.5px] font-mono text-white/20">{svc.num}</span>
                </div>

                <h3 className="text-[16px] font-bold text-white mb-2.5 tracking-tight group-hover:text-white transition-colors">
                  {svc.title}
                </h3>

                <p className="text-[14px] text-white/40 leading-[1.7] flex-1 mb-5">
                  {svc.desc}
                </p>

                <div className="flex items-center gap-1.5 text-[12.5px] font-bold transition-all duration-150"
                  style={{ color: svc.accent + 'aa' }}>
                  Explore
                  <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform duration-150" />
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        {/* TPF — full width featured card */}
        {SERVICES.filter(s => s.featured).map(svc => (
          <ScrollReveal key={svc.href} delay={0.3}>
            <Link
              href={svc.href}
              className="group flex flex-col md:flex-row md:items-center gap-6 p-8 rounded-xl border border-gold/25 bg-gradient-to-r from-[#0d2654] to-[#0a1a40] hover:border-gold/45 hover:from-[#102d60] hover:to-[#0c1f4a] transition-all duration-200"
            >
              <div className="flex items-center gap-5 md:flex-1">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-gold/15 border border-gold/30 group-hover:scale-110 transition-transform duration-200">
                  <svc.Icon size={22} strokeWidth={1.75} className="text-gold" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <h3 className="text-[17px] font-bold text-gold tracking-tight">{svc.title}</h3>
                    <span className="text-[11.5px] font-bold tracking-[1.5px] text-gold/60 border border-gold/25 rounded-full px-2.5 py-0.5 uppercase">Proprietary</span>
                  </div>
                  <p className="text-[14.5px] text-white/55 leading-[1.65] max-w-[640px]">{svc.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[13.5px] font-bold text-gold/70 group-hover:text-gold shrink-0 transition-colors duration-150">
                TSI's proprietary differentiator
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-150" />
              </div>
            </Link>
          </ScrollReveal>
        ))}

      </div>

    </section>
  )
}
