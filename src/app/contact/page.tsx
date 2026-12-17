import type { Metadata } from 'next'
import ContactForm from '@/components/contact/ContactForm'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Talk to a TSI practice lead. No pitch decks — just a direct conversation about your technology challenge.',
}

const OFFICES = [
  {
    city: 'Dublin, Ireland',
    type: 'Global HQ',
    address: 'TSI — TPF Software, Dublin, Ireland',
    phone: 'Available on request',
    email: 'emea@tpfsoftware.com',
  },
  {
    city: 'Bangalore, India',
    type: 'Engineering Centre',
    address: 'TSI — TPF Software India, Bangalore 560001',
    phone: 'Available on request',
    email: 'india@tpfsoftware.com',
  },
  {
    city: 'Atlanta, USA',
    type: 'Americas Office',
    address: 'TSI — TPF Software, Atlanta, GA',
    phone: 'Available on request',
    email: 'americas@tpfsoftware.com',
  },
]

const SERVICES = [
  'AI & Generative AI',
  'Data Engineering & Platforms',
  'Data & Analytics',
  'App Dev & Modernization',
  'Quality Engineering',
  'Cloud & Infrastructure',
  'Salesforce',
  'ServiceNow',
  'TPF Modernization',
  'General Enquiry',
]

export default function ContactPage(): JSX.Element {
  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-12 pb-16 border-b border-border">
        <div className="container-site">
          <ScrollReveal>
            <div className="section-label">Get in Touch</div>
            <h1 className="text-[38px] lg:text-[48px] font-extrabold text-navy leading-[1.1] tracking-[-0.03em] mb-4 max-w-2xl">
              Let&apos;s Talk About Your Technology Challenge.
            </h1>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.8] max-w-xl">
              A 30-minute briefing with a TSI practice lead. No pitch decks — a direct conversation about
              what you&apos;re trying to build or modernize and whether TSI is the right partner.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-[1fr_380px] gap-14 items-start">

            {/* Form */}
            <ScrollReveal direction="left">
              <div className="bg-white border border-border rounded-2xl p-8 shadow-card">
                <h2 className="text-[20px] font-bold text-navy mb-1.5">Send Us a Message</h2>
                <p className="text-[14.5px] text-muted mb-7">
                  We respond within one business day. Fields marked * are required.
                </p>
                <ContactForm services={SERVICES} />
              </div>
            </ScrollReveal>

            {/* Sidebar */}
            <div className="space-y-5">

              {/* What to expect */}
              <ScrollReveal direction="right" delay={0.05}>
                <div className="bg-light border border-border rounded-xl p-6">
                  <h3 className="text-[15px] font-bold text-navy mb-4">What Happens Next</h3>
                  <div className="space-y-4">
                    {[
                      { num: '01', text: 'Your message reaches the relevant practice lead directly — not a sales queue.' },
                      { num: '02', text: 'We respond within one business day to schedule a 30-minute briefing.' },
                      { num: '03', text: 'The briefing is a peer conversation — CTO to CTO, or practice lead to your team.' },
                      { num: '04', text: 'We propose a specific engagement scope, or tell you honestly if we\'re not the right fit.' },
                    ].map((step) => (
                      <div key={step.num} className="flex gap-3 items-start">
                        <div className="w-6 h-6 min-w-[24px] bg-navy rounded flex items-center justify-center text-gold text-[12px] font-black">
                          {step.num}
                        </div>
                        <p className="text-[14.5px] text-muted leading-[1.6]">{step.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Response time */}
              <ScrollReveal direction="right" delay={0.1}>
                <div className="bg-gold/10 border border-gold/25 rounded-xl p-5 flex gap-3 items-start">
                  <Clock size={16} className="text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[14.5px] font-bold text-navy mb-0.5">Response SLA</div>
                    <p className="text-[14px] text-muted leading-[1.6]">
                      All enquiries receive a response within one business day across all time zones.
                      For urgent matters, call your nearest office directly.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Global email */}
              <ScrollReveal direction="right" delay={0.12}>
                <a
                  href="mailto:info@tpfsoftware.com"
                  className="flex items-center gap-3 bg-white border border-border rounded-xl p-5 hover:border-navy transition-colors group"
                >
                  <Mail size={18} className="text-gold" />
                  <div>
                    <div className="text-[12.5px] font-bold text-muted uppercase tracking-wider mb-0.5">Global Enquiries</div>
                    <div className="text-[15px] font-semibold text-navy group-hover:text-navy/80">info@tpfsoftware.com</div>
                  </div>
                </a>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Office locations */}
      <section className="py-16 bg-light border-t border-border">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">Our Offices</div>
            <h2 className="section-title">Where to Find Us</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-5">
            {OFFICES.map((office, i) => (
              <ScrollReveal key={office.city} delay={i * 0.08}>
                <div className="bg-white border border-border rounded-xl overflow-hidden">
                  <div className="h-1.5 bg-navy" />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-[16px] font-bold text-navy">{office.city}</div>
                      <span className="text-[11.5px] font-bold text-amber-700 bg-gold/10 border border-gold/25 rounded px-2 py-0.5 uppercase tracking-wider">
                        {office.type}
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-2.5">
                        <MapPin size={13} className="text-muted mt-0.5 flex-shrink-0" />
                        <p className="text-[14px] text-muted leading-snug">{office.address}</p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone size={13} className="text-muted flex-shrink-0" />
                        <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-[14px] text-muted hover:text-navy transition-colors">
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Mail size={13} className="text-muted flex-shrink-0" />
                        <a href={`mailto:${office.email}`} className="text-[14px] text-gold hover:text-gold/80 transition-colors">
                          {office.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
