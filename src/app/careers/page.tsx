import type { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CtaStrip from '@/components/home/CtaStrip'
import { MapPin, Clock, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join TSI — TPF Software India. Build mission-critical technology for the world\'s leading airlines and banks.',
}

const VALUES = [
  {
    icon: '🎯',
    title: 'Mission-Critical Mindset',
    body: 'We build systems where failure is not an option. Every engineer at TSI internalises what it means for code to process 10 billion transactions a year — and delivers accordingly.',
  },
  {
    icon: '🚀',
    title: 'Ownership from Day One',
    body: 'No permission culture, no queue of approvals. TSI engineers are handed real problems with real consequences — and trusted to solve them with senior support when needed.',
  },
  {
    icon: '🌐',
    title: 'Global Impact, Local Roots',
    body: 'Our Bangalore engineering centre works directly with Fortune 500 clients across six continents. Your code runs inside Delta Air Lines, Emirates, and Citibank — not a demo environment.',
  },
  {
    icon: '📈',
    title: 'Career Velocity',
    body: 'TSI promotes on capability, not tenure. Engineers who move fast and take ownership lead teams within 18 months. We invest in certification paths, conference budgets, and structured mentorship.',
  },
  {
    icon: '🤝',
    title: 'Collaborative Depth',
    body: 'Small enough to know every person on your project, large enough to have nine specialist practice areas. Cross-functional learning is a feature, not a benefit we mention in job descriptions.',
  },
  {
    icon: '🔒',
    title: 'Stability You Can Count On',
    body: 'A Constellation Software company since 2018, TSI has never laid off for market conditions. We grow through client expansion and talent investment — not cycles of hire-and-cut.',
  },
]

const OPEN_ROLES = [
  {
    title: 'Senior Data Engineer — Databricks & dbt',
    location: 'Bangalore, India',
    type: 'Full-time',
    team: 'Data Engineering',
    href: '/contact',
  },
  {
    title: 'z/TPF Systems Engineer',
    location: 'Bangalore, India · Dublin, Ireland',
    type: 'Full-time',
    team: 'TPF Modernization',
    href: '/contact',
  },
  {
    title: 'AI/ML Engineer — Agentic Workflows',
    location: 'Bangalore, India',
    type: 'Full-time',
    team: 'AI & Generative AI',
    href: '/contact',
  },
  {
    title: 'Salesforce FSC Architect',
    location: 'Bangalore, India · Remote',
    type: 'Full-time',
    team: 'Salesforce',
    href: '/contact',
  },
  {
    title: 'Quality Engineer — Aviation Systems',
    location: 'Bangalore, India',
    type: 'Full-time',
    team: 'Quality Engineering',
    href: '/contact',
  },
  {
    title: 'Cloud Infrastructure Engineer — AWS / Azure',
    location: 'Bangalore, India · Remote',
    type: 'Full-time',
    team: 'Cloud & Infrastructure',
    href: '/contact',
  },
]

const BENEFITS = [
  { label: 'Competitive CTC', detail: 'Market-benchmarked compensation reviewed annually' },
  { label: 'Health & Wellness', detail: 'Comprehensive medical, dental, and vision cover for employees and dependants' },
  { label: 'Learning Budget', detail: '₹1L+ annual budget for certifications, courses, and conferences' },
  { label: 'Flexible Hours', detail: 'Core hours framework — results over presence' },
  { label: 'Global Exposure', detail: 'Rotational client-site assignments across Dublin, Atlanta, Dubai, and Auckland' },
  { label: 'Equity Participation', detail: 'Constellation Software stock purchase plan for eligible team members' },
]

const TEAM_COLORS: Record<string, string> = {
  'Data Engineering': 'text-blue-700 bg-blue-50 border-blue-200',
  'TPF Modernization': 'text-purple-700 bg-purple-50 border-purple-200',
  'AI & Generative AI': 'text-indigo-700 bg-indigo-50 border-indigo-200',
  'Salesforce': 'text-teal-700 bg-teal-50 border-teal-200',
  'Quality Engineering': 'text-green-700 bg-green-50 border-green-200',
  'Cloud & Infrastructure': 'text-orange-700 bg-orange-50 border-orange-200',
}

export default function CareersPage(): JSX.Element {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy pt-16 pb-20">
        <div className="container-site">
          <ScrollReveal>
            <div className="text-gold text-[12.5px] font-bold tracking-[1.5px] uppercase mb-4">Join TSI</div>
            <h1 className="text-[42px] lg:text-[54px] font-extrabold text-white leading-[1.08] tracking-[-0.03em] mb-5 max-w-3xl">
              Build Technology That{' '}
              <span className="text-gold">Cannot Afford to Fail.</span>
            </h1>
            <p className="text-[16px] text-white/70 leading-[1.8] max-w-2xl mb-8">
              At TSI, your code processes billions of airline reservations, guards trillions in
              financial transactions, and powers decisions that affect millions of travellers every day.
              If that context matters to you, you belong here.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#open-roles" className="btn-primary">View Open Roles →</a>
              <a
                href="mailto:info@tpfsoftware.com"
                className="inline-flex items-center gap-2 bg-transparent text-white font-semibold text-sm px-7 py-3 rounded-md border border-white/40 hover:border-white hover:bg-white/10 transition-colors duration-150"
              >
                Send Your CV
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats strip */}
      <div className="bg-gold">
        <div className="container-site py-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: '150+', label: 'Engineers globally' },
            { value: '36', label: 'Years of delivery' },
            { value: '6', label: 'Global locations' },
            { value: '9', label: 'Practice areas' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-[26px] font-extrabold text-navy leading-none">{stat.value}</div>
              <div className="text-[12.5px] text-navy/70 font-medium mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Why TSI */}
      <section className="py-20 bg-white">
        <div className="container-site">
          <ScrollReveal>
            <div className="section-label">Why TSI</div>
            <h2 className="section-title mb-10">What Makes TSI Different</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.07}>
                <div className="card-base rounded-xl p-7 h-full">
                  <div className="text-[28px] mb-4">{v.icon}</div>
                  <h3 className="text-[16px] font-bold text-navy mb-2">{v.title}</h3>
                  <p className="text-[14.5px] text-muted leading-[1.7]">{v.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section id="open-roles" className="py-20 bg-light border-y border-border">
        <div className="container-site">
          <ScrollReveal>
            <div className="section-label">Open Positions</div>
            <h2 className="section-title mb-8">Current Openings</h2>
          </ScrollReveal>

          <div className="space-y-3 mb-8">
            {OPEN_ROLES.map((role, i) => (
              <ScrollReveal key={role.title} delay={i * 0.06}>
                <Link
                  href={role.href}
                  className="group card-base rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className={`text-[11.5px] font-bold tracking-wider uppercase border rounded px-2 py-0.5 ${TEAM_COLORS[role.team] ?? 'text-slate bg-white border-border'}`}>
                        {role.team}
                      </span>
                    </div>
                    <h3 className="text-[16px] font-bold text-navy group-hover:text-navy/80 transition-colors">
                      {role.title}
                    </h3>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 flex-shrink-0">
                    <div className="flex items-center gap-1.5 text-[13.5px] text-muted">
                      <MapPin size={12} />
                      {role.location}
                    </div>
                    <div className="flex items-center gap-1.5 text-[13.5px] text-muted">
                      <Clock size={12} />
                      {role.type}
                    </div>
                    <div className="flex items-center gap-1 text-[13.5px] font-bold text-gold group-hover:gap-2 transition-all">
                      Apply <ArrowRight size={12} />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <p className="text-[14.5px] text-muted text-center">
              Don&apos;t see the right fit?{' '}
              <a href="mailto:info@tpfsoftware.com" className="text-gold font-semibold hover:underline">
                Send us your CV
              </a>{' '}
              — we hire for capability ahead of specific openings.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="container-site">
          <ScrollReveal>
            <div className="section-label">What You Get</div>
            <h2 className="section-title mb-10">Benefits & Perks</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BENEFITS.map((b, i) => (
              <ScrollReveal key={b.label} delay={i * 0.06}>
                <div className="card-base rounded-xl p-6">
                  <div className="w-2 h-2 rounded-full bg-gold mb-3" />
                  <div className="text-[15px] font-bold text-navy mb-1">{b.label}</div>
                  <div className="text-[14.5px] text-muted leading-[1.6]">{b.detail}</div>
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
