import type { Metadata } from 'next'
import Link from 'next/link'
import { SERVICE_DATA } from '@/lib/serviceData'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CtaStrip from '@/components/home/CtaStrip'
import { ArrowRight, Bot, Database, BarChart3, Code2, CheckSquare, Cloud, Cpu } from 'lucide-react'

const SERVICE_ICONS: Record<string, React.ElementType> = {
  'ai-generative-ai':    Bot,
  'data-engineering':    Database,
  'data-analytics':      BarChart3,
  'app-modernization':   Code2,
  'quality-engineering': CheckSquare,
  'cloud-infrastructure':Cloud,
  'tpf-modernization':   Cpu,
}

export const metadata: Metadata = {
  title: 'Services',
  description: 'Seven practice areas covering AI & Generative AI, Data Engineering, Analytics, App Modernization, Quality Engineering, Cloud, and z/TPF Modernization.',
}

export default function ServicesPage(): JSX.Element {
  const services = Object.entries(SERVICE_DATA)

  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-12 pb-16 border-b border-border">
        <div className="container-site">
          <ScrollReveal>
            <div className="section-label">What We Do</div>
            <h1 className="section-title mb-3">Seven Practice Areas. One Accountable Partner.</h1>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.8] max-w-2xl">
              Each practice is staffed by domain specialists — aviation and banking practitioners who write modern code.
              Not generalists placed on industry accounts.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-white">
        <div className="container-site">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map(([slug, svc], i) => (
              <ScrollReveal key={slug} delay={i * 0.05}>
                <Link
                  href={`/services/${slug}`}
                  className="group card-base rounded-xl p-6 flex flex-col h-full hover:border-navy/30"
                >
                  <div className="w-10 h-10 rounded-xl bg-navy/8 flex items-center justify-center mb-4">
                    {(() => { const Icon = SERVICE_ICONS[slug] ?? Bot; return <Icon size={20} className="text-navy" /> })()}
                  </div>
                  <h2 className="text-[16px] font-bold text-navy mb-2 group-hover:text-navy/80">{svc.title}</h2>
                  <p className="text-[14.5px] text-muted leading-[1.65] flex-1">{svc.subheadline}</p>
                  <div className="flex items-center gap-1.5 text-[13.5px] font-bold text-gold mt-4">
                    Explore Practice
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip />
    </>
  )
}
