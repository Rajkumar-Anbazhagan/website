import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ui/ScrollReveal'

const FEATURED = {
  tag: 'Featured Article · Aviation',
  title: 'Beyond the Mainframe: How Leading Airlines Are Building AI-Native Operations Without Replacing Their TPF Core',
  teaser: 'The conventional wisdom says you must rip and replace before you can innovate. The most sophisticated aviation CIOs have found a better path — and TSI built it with them.',
  href: '/insights/beyond-the-mainframe-ai-native-aviation',
  date: 'June 2026',
  readTime: '8 min read',
  image: '/tsi-professional-services.png',
}

const RECENT = [
  { tag: 'App Modernization', title: 'The Strangler Fig Playbook for Mission-Critical Banking Systems', href: '/insights/strangler-fig-banking' },
  { tag: 'Salesforce', title: 'Salesforce FSC: The Integration Your Vendor Won\'t Talk About', href: '/insights/salesforce-fsc-integration' },
  { tag: 'AI & GenAI', title: 'The Responsible AI Framework Every Airline Should Deploy First', href: '/insights/responsible-ai-airlines' },
]

export default function InsightsPreview(): JSX.Element {
  return (
    <section className="py-20 bg-light border-y border-border">
      <div className="container-site">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <div className="section-label">Latest from TSI Insights</div>
              <h2 className="section-title">Thought Leadership from the Field.</h2>
            </div>
            <Link href="/insights" className="btn-secondary whitespace-nowrap self-start sm:self-auto">
              All Insights →
            </Link>
          </div>
        </ScrollReveal>

        {/* Featured */}
        <ScrollReveal delay={0.1}>
          <Link
            href={FEATURED.href}
            className="group card-base rounded-xl p-7 mb-4 grid md:grid-cols-[1fr_180px] gap-8 items-center"
          >
            <div>
              <div className="text-[12px] font-bold tracking-[1.2px] text-gold uppercase mb-2.5">
                {FEATURED.tag}
              </div>
              <h3 className="text-[19px] font-bold text-navy leading-[1.35] mb-3 group-hover:text-navy/80 transition-colors">
                {FEATURED.title}
              </h3>
              <p className="text-[15px] text-muted leading-[1.75] mb-4">{FEATURED.teaser}</p>
              <span className="text-[14.5px] font-bold text-navy border-b-2 border-gold pb-0.5">
                Read the Article →
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="bg-light border border-border rounded-xl h-[120px] overflow-hidden relative">
                <Image
                  src={FEATURED.image}
                  alt="TSI Insights — Aviation"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-[12.5px] text-muted text-center">{FEATURED.date} · {FEATURED.readTime}</div>
            </div>
          </Link>
        </ScrollReveal>

        {/* Recent 3 */}
        <div className="grid sm:grid-cols-3 gap-4">
          {RECENT.map((item, i) => (
            <ScrollReveal key={item.href} delay={0.15 + i * 0.07}>
              <Link href={item.href} className="group card-base rounded-xl p-5 h-full flex flex-col">
                <div className="text-[12px] font-bold tracking-[0.8px] text-gold uppercase mb-2">{item.tag}</div>
                <h4 className="text-[14.5px] font-semibold text-navy leading-[1.5] group-hover:text-navy/80 transition-colors flex-1">
                  {item.title}
                </h4>
                <div className="text-[13.5px] font-semibold text-gold mt-3">Read →</div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
