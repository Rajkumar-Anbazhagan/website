import Link from 'next/link'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { ArrowRight, Calendar } from 'lucide-react'

export default function CtaStrip(): JSX.Element {
  return (
    <section className="py-20 gradient-hero relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-line-grid opacity-100 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 70% at 80% 50%, rgba(200,169,81,0.08) 0%, transparent 70%)' }}
      />

      <div className="container-site relative z-10">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 border border-gold/30 bg-gold/10 rounded-full px-4 py-1.5 mb-7">
              <Calendar size={12} className="text-gold/80" />
              <span className="text-[12.5px] font-bold tracking-[1.4px] text-gold/80 uppercase">
                30-Minute Executive Briefing
              </span>
            </div>

            <h2 className="text-display-lg font-extrabold text-white leading-tight tracking-tight mb-5 text-balance">
              Ready to Transform Your Mission-Critical Systems?
            </h2>

            <p className="text-[16px] text-white/55 leading-[1.75] mb-9 max-w-xl mx-auto">
              Schedule a briefing with a TSI practice lead — no pitch decks, just a direct
              conversation about your challenge and what measurable outcomes look like for your organisation.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact" className="btn-primary-gold text-[15px] font-bold px-8 py-4">
                Request a Briefing <ArrowRight size={15} />
              </Link>
              <Link href="/services" className="btn-ghost text-[15px] px-8 py-4">
                Explore Services
              </Link>
            </div>

            {/* Social proof strip */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-white/10">
              {[
                'Average response: under 4 hours',
                'No obligation, no sales pressure',
                'Direct access to practice leads',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold/60" />
                  <span className="text-[13.5px] text-white/40 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
