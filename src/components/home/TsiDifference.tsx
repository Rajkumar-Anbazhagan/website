import Image from 'next/image'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { CheckCircle } from 'lucide-react'

const PILLARS = [
  {
    title: 'Proprietary Depth No One Else Has',
    body: 'TSI built and maintains the world\'s leading tooling suite for IBM z/TPF. Competitors offer proximity to the platform. We built the platform tools.',
  },
  {
    title: 'Full-Spectrum Transformation Stack',
    body: 'From Agentic AI and Data Lakehouses to Salesforce FSC, ServiceNow, and cloud-native modernization — the complete enterprise stack from one accountable partner.',
  },
  {
    title: 'Industry-Native Engineering Teams',
    body: 'Our engineers are aviation-domain practitioners who write modern code. That domain compression eliminates months of onboarding friction on every engagement.',
  },
  {
    title: 'A Track Record Where Failure Is Not an Option',
    body: 'Delta, Emirates, Aer Lingus, Citibank, AMEX — partnerships earned through precision delivery in the most demanding technology environments in the world.',
  },
]

const ADVANTAGES = [
  'Zero production incidents from TSI-led migrations',
  '10B+ transactions annually across TSI-supported systems',
  'Average client tenure: 8.4 years',
  'Dedicated practice leads per client, not rotational teams',
]

export default function TsiDifference(): JSX.Element {
  return (
    <section className="py-24 bg-white">
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-20 items-start">

          {/* ── Left ── */}
          <ScrollReveal direction="left">
            <div className="section-label">Why TSI</div>
            <h2 className="text-display-lg font-extrabold text-navy leading-tight tracking-tight mt-1 mb-1 text-balance">
              The Rare Combination of Deep Legacy Expertise and Modern Capability.
            </h2>
            <div className="gold-bar shimmer-gold" />

            <p className="text-[16px] text-muted leading-[1.8] mb-8">
              TSI is the only technology partner that speaks the language of your legacy systems
              and writes the code of your future. Thirty-six years of mission-critical expertise —
              now amplified by AI, cloud, and data engineering — purpose-built for Aviation,
              Banking, and Hospitality enterprises.
            </p>

            {/* Executive quote */}
            <figure className="bg-[#F8FAFD] border border-border rounded-2xl p-7 mb-8">
              <blockquote className="mb-5">
                <p className="text-[16px] text-navy leading-[1.8] font-medium">
                  &ldquo;We do not ask you to shut down to move forward. TSI has perfected
                  incremental modernization for systems that process millions of transactions
                  daily — and our clients have never lost a single production hour to a TSI
                  migration.&rdquo;
                </p>
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-navy/10 overflow-hidden flex-shrink-0">
                  <Image
                    src="/leadership/karthikeyan.jpg"
                    alt="Karthikeyan Doraiswamy"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-[14.5px] font-bold text-navy">Karthikeyan Doraiswamy</div>
                  <div className="text-[13px] text-muted">Managing Director, TSI</div>
                </div>
              </figcaption>
            </figure>

            {/* Key advantages */}
            <ul className="space-y-2.5">
              {ADVANTAGES.map((adv) => (
                <li key={adv} className="flex items-start gap-2.5">
                  <CheckCircle size={15} className="text-gold mt-0.5 flex-shrink-0" />
                  <span className="text-[15px] text-slate leading-snug">{adv}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* ── Right: Pillars ── */}
          <div className="flex flex-col gap-4 lg:pt-14">
            {PILLARS.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.09} direction="right">
                <div className="group bg-white border border-border rounded-2xl p-6 flex gap-5 items-start
                               hover:border-navy/25 hover:shadow-card-hover transition-all duration-200">
                  {/* Number badge */}
                  <div className="w-9 h-9 min-w-[36px] bg-navy rounded-xl flex items-center justify-center
                                  text-[12.5px] font-black text-gold flex-shrink-0 group-hover:bg-[#0d2654] transition-colors">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="text-[15.5px] font-bold text-navy mb-1.5 leading-snug">{p.title}</h3>
                    <p className="text-[14.5px] text-muted leading-[1.7]">{p.body}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
