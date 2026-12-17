import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ui/ScrollReveal'

interface Industry {
  icon?: string
  image?: string
  title: string
  href: string
  desc: string
  clients: string[]
  isNew?: boolean
}

const INDUSTRIES: Industry[] = [
  {
    image: '/tsi-professional-services.png',
    title: 'Aviation & Travel',
    href: '/industries/aviation',
    desc: 'From passenger reservations to ground operations AI — engineering backbone for leading airlines since before online booking existed.',
    clients: ['DELTA', 'EMIRATES', 'AER LINGUS', 'AIR NZ'],
  },
  {
    icon: '🏦',
    title: 'Banking & Financial Services',
    href: '/industries/banking',
    desc: 'High-volume transaction processing, regulatory data platforms, and AI-driven risk intelligence — where every millisecond matters.',
    clients: ['CITIBANK', 'AMEX', 'US BANKS'],
  },
  {
    icon: '🏨',
    title: 'Travel & Hospitality',
    href: '/industries/travel-hospitality',
    desc: 'Data platforms, AI personalisation, and GDS integration for hotels, OTAs, and travel management companies — built on 36 years of travel industry depth.',
    clients: ['MARRIOTT', 'TRAVELPORT', 'GLOBAL OTAs'],
    isNew: true,
  },
]

export default function Industries(): JSX.Element {
  return (
    <section className="py-20 bg-white">
      <div className="container-site">
        <ScrollReveal>
          <div className="section-label">Who We Serve</div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <h2 className="section-title">Three Industries. Unmatched Domain Depth.</h2>

            <Link href="/industries" className="btn-secondary whitespace-nowrap self-start sm:self-auto">
              All Industries →
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES.map((ind, i) => (
            <ScrollReveal key={ind.href} delay={i * 0.1}>
              <Link
                href={ind.href}
                className="group card-base rounded-xl overflow-hidden flex flex-col h-full"
              >
                {/* Top accent bar */}
                <div className="h-[5px] bg-navy group-hover:bg-gold transition-colors duration-300" />

                <div className="p-7 flex flex-col flex-1">
                  <div className="mb-4">
                    {ind.image != null ? (
                      <Image
                        src={ind.image}
                        alt={ind.title}
                        width={120}
                        height={80}
                        className="w-[120px] h-[80px] object-cover rounded-lg"
                      />
                    ) : (
                      <div className="text-[30px]">{ind.icon}</div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-[16px] font-bold text-navy">{ind.title}</h3>
                    {ind.isNew === true && (
                      <span className="text-[11.5px] font-bold tracking-wider text-amber-700 bg-gold/10 border border-gold/25 px-2 py-0.5 rounded uppercase">
                        New
                      </span>
                    )}
                  </div>

                  <p className="text-[14.5px] text-muted leading-[1.7] mb-5 flex-1">{ind.desc}</p>

                  {/* Client chips */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {ind.clients.map((c) => (
                      <span key={c} className="text-[11.5px] font-bold tracking-[0.6px] text-muted uppercase bg-light border border-border rounded px-2 py-1">
                        {c}
                      </span>
                    ))}
                  </div>

                  <div className="text-[13.5px] font-bold text-navy border-b-2 border-gold pb-0.5 w-fit
                                  group-hover:border-navy transition-colors duration-150">
                    Explore {ind.title.split(' ')[0]} →
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
