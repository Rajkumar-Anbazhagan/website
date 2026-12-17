import AnimatedCounter from '@/components/ui/AnimatedCounter'
import ScrollReveal from '@/components/ui/ScrollReveal'

const STATS = [
  { value: '36',  suffix: '+',    label: 'Years of z/TPF & mainframe engineering excellence', sublabel: 'Founded 1988' },
  { value: '10',  suffix: 'B+',   label: 'Annual transactions across TSI-supported systems',  sublabel: 'Per year, live production' },
  { value: '99',  suffix: '.99%', label: 'Uptime SLA delivered to Tier-1 aviation & banking', sublabel: 'Contractually committed' },
  { value: '150', suffix: '+',    label: 'Certified engineers across six global locations',    sublabel: 'In Bangalore, Dublin, Atlanta & more' },
]

export default function StatsSection(): JSX.Element {
  return (
    <section className="py-20 gradient-navy relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-line-grid opacity-60 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(200,169,81,0.07) 0%, transparent 80%)' }}
      />

      <div className="container-site relative z-10">
        <ScrollReveal className="text-center mb-14">
          <div className="section-label text-gold text-center">TSI by the Numbers</div>
          <h2 className="text-display-lg font-extrabold text-white text-center leading-tight tracking-tight mt-1">
            Three Decades of Measurable Impact.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="relative rounded-2xl p-px overflow-hidden"
                style={{ background: 'linear-gradient(145deg, rgba(200,169,81,0.25) 0%, rgba(255,255,255,0.06) 100%)' }}>
                <div className="bg-white/4 backdrop-blur-sm rounded-2xl p-7 text-center h-full border border-white/5">
                  {/* Metric */}
                  <div className="text-[44px] sm:text-[52px] font-black text-white leading-none mb-2">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      suffixClassName="text-gold text-[32px]"
                      duration={1800}
                    />
                  </div>
                  <p className="text-[13.5px] text-white/55 leading-snug mb-2">{stat.label}</p>
                  <div className="text-[12px] font-semibold text-gold/60 tracking-wide">{stat.sublabel}</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
