import type { Metadata } from 'next'
import Image from 'next/image'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CtaStrip from '@/components/home/CtaStrip'

export const metadata: Metadata = {
  title: 'About TSI',
  description: 'TSI (TPF Software India) — 36 years of mission-critical technology for aviation and banking. A Constellation Software company.',
}

const TIMELINE = [
  { year: '1986', title: 'A COMPANY WAS BORN',              event: 'Information Technology company founded in 1986 pioneered the development of products based on IBM\'s TPF and z/OS technologies that several fortune 500 companies use.' },
  { year: '2000', title: 'A NEW MILLENNIUM',                 event: 'TSI plans to be more than a TPF product company. With the core being engineering, the company started to focus on long-term sustainability.' },
  { year: '2005', title: 'FORAY INTO IT SERVICES',           event: 'TSI entered the IT services segment, starting with legacy technologies and evolved into open systems and testing services.' },
  { year: '2015', title: 'START OF DIGITAL ERA',             event: 'TSI started working closely with airlines, helping them reduce their turnaround time by providing state-of-the-art ground handling technology through digital solutions.' },
  { year: '2020', title: 'ACQUIRED BY CSI',                  event: 'Started a new era by becoming a part of Constellation Software Inc.' },
  { year: '2022', title: 'FIRST ACQUISITION AS A CSI COMPANY', event: 'TSI along with Juniper group made its first acquisition with Airport Information Systems (AIS).' },
  { year: '',     title: 'Our Growth Continues',             event: '' },
]

const LEADERSHIP = [
  { name: 'Karthikeyan Doraiswamy', title: 'Managing Director',                       photo: '/leadership/karthikeyan.jpg' },
  { name: 'Nagaraj Krishnamurthy',  title: 'Senior Vice President — Products',         photo: '/leadership/nagaraj.jpg' },
  { name: 'Ramachandran Srinivasan',title: 'Senior Vice President — Professional Services', photo: '/leadership/ramachandran.jpg' },
  { name: 'Kiran Tana',             title: 'Associate Director',                       photo: '/leadership/kiran.jpg' },
  { name: 'Anila Appu',             title: 'Head — Finance',                           photo: '/leadership/anila.jpg' },
  { name: 'Jaishree Vignesh',       title: 'Head — People First',                      photo: '/leadership/jaishree.jpg' },
]

const LOCATIONS = [
  { city: 'Dublin', country: 'Ireland', type: 'HQ' },
  { city: 'Bangalore', country: 'India', type: 'Engineering Centre' },
  { city: 'Atlanta', country: 'USA', type: 'Americas Office' },
  { city: 'London', country: 'UK', type: 'EMEA Office' },
  { city: 'Dubai', country: 'UAE', type: 'Middle East Office' },
  { city: 'Auckland', country: 'New Zealand', type: 'Asia-Pacific Office' },
]

export default function AboutPage(): JSX.Element {
  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-12 pb-16 border-b border-border">
        <div className="container-site">
          <ScrollReveal>
            <div className="section-label">About TSI</div>
            <h1 className="text-[38px] lg:text-[48px] font-extrabold text-navy leading-[1.1] tracking-[-0.03em] mb-4 max-w-3xl">
              Thirty-Six Years of Engineering the Systems That Move the World.
            </h1>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.8] max-w-2xl">
              TSI (TPF Software India) is a Constellation Software company delivering mission-critical technology
              for aviation, banking, and hospitality enterprises worldwide. We are the firm you call when failure is not an option.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="container-site max-w-3xl">
          <ScrollReveal>
            <div className="section-label">Our Mission</div>
            <h2 className="section-title mb-4">Engineering at the Intersection of Reliability and Innovation.</h2>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.85] mb-6">
              TSI exists to solve the hardest technology problems in aviation and financial services — the ones where
              complexity, scale, and the cost of failure eliminate all but the most experienced engineering partners.
            </p>
            <p className="text-[16px] text-muted leading-[1.85]">
              We are not a generic services firm that placed a team on your industry account. We are practitioners
              who have operated in your systems since before many of your current engineers were in the workforce.
              That depth is not marketed — it is demonstrated, engagement after engagement, for 36 years.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="py-16 bg-light border-y border-border">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">Leadership</div>
            <h2 className="section-title">Executive Team</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEADERSHIP.map((person, i) => (
              <ScrollReveal key={person.name} delay={i * 0.08}>
                <div className="bg-white border border-border rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-200">
                  <div className="relative w-full aspect-[4/3] bg-light">
                    <Image
                      src={person.photo}
                      alt={person.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-[16px] font-bold text-navy mb-1">{person.name}</div>
                    <div className="text-[12.5px] font-semibold text-gold uppercase tracking-wider">{person.title}</div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">Our Journey</div>
            <h2 className="section-title">36 Years of Firsts</h2>
          </ScrollReveal>
          <div className="relative">
            <div className="absolute left-[72px] top-0 bottom-0 w-px bg-border" />
            <div className="space-y-6">
              {TIMELINE.map((item, i) => (
                <ScrollReveal key={item.year || item.title} delay={i * 0.05}>
                  <div className="flex gap-6 items-start">
                    <div className="w-[72px] flex-shrink-0 text-right">
                      {item.year !== '' && (
                        <span className="text-[14.5px] font-bold text-gold">{item.year}</span>
                      )}
                    </div>
                    <div className="relative flex-shrink-0 mt-1">
                      <div className={`w-3 h-3 rounded-full border-2 border-white ring-2 ring-border ${item.year === '' ? 'bg-gold' : 'bg-navy'}`} />
                    </div>
                    <div className="pb-2">
                      {item.title !== '' && (
                        <p className="text-[12.5px] font-bold tracking-widest text-navy/50 uppercase mb-1">{item.title}</p>
                      )}
                      {item.event !== '' && (
                        <p className="text-[15px] text-slate leading-[1.7]">{item.event}</p>
                      )}
                      {item.year === '' && (
                        <p className="text-[16px] font-semibold text-navy">{item.title}</p>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Locations */}
      <section className="py-16 bg-light border-y border-border">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">Where We Are</div>
            <h2 className="section-title">Six Global Locations</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LOCATIONS.map((loc, i) => (
              <ScrollReveal key={loc.city} delay={i * 0.07}>
                <div className="bg-white border border-border rounded-xl p-5 flex items-center gap-4">
                  <div className="w-10 h-10 bg-navy rounded-md flex items-center justify-center text-gold font-black text-[15px]">
                    {loc.city[0]}
                  </div>
                  <div>
                    <div className="text-[15px] font-bold text-navy">{loc.city}, {loc.country}</div>
                    <div className="text-[12.5px] text-muted">{loc.type}</div>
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
