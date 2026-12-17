'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CtaStrip from '@/components/home/CtaStrip'

const CATEGORIES = [
  'All', 'AI & GenAI', 'Data Engineering', 'Aviation', 'Banking', 'App Modernization',
  'Quality Engineering', 'Cloud', 'Salesforce', 'ServiceNow', 'TPF Modernization',
]

const INSIGHTS = [
  {
    slug: 'beyond-the-mainframe-ai-native-aviation',
    category: 'Aviation',
    title: 'Beyond the Mainframe: How Leading Airlines Are Building AI-Native Operations Without Replacing Their TPF Core',
    excerpt: 'The conventional wisdom says you must rip and replace before you can innovate. The most sophisticated aviation CIOs have found a better path — and TSI built it with them.',
    date: 'June 2026', readTime: 8, featured: true,
  },
  {
    slug: 'strangler-fig-banking',
    category: 'App Modernization',
    title: 'The Strangler Fig Playbook for Mission-Critical Banking Systems',
    excerpt: "How to decompose a core banking monolith incrementally, without a single production outage — a framework from TSI's engineering practice.",
    date: 'May 2026', readTime: 11, featured: false,
  },
  {
    slug: 'salesforce-fsc-integration',
    category: 'Salesforce',
    title: "Salesforce FSC: The Integration Your Vendor Won't Talk About",
    excerpt: 'FSC without core banking integration is an expensive contact database. Here is how TSI solves the integration problem that most SIs avoid.',
    date: 'May 2026', readTime: 7, featured: false,
  },
  {
    slug: 'responsible-ai-airlines',
    category: 'AI & GenAI',
    title: 'The Responsible AI Framework Every Airline Should Deploy First',
    excerpt: 'Before you deploy generative AI in operations, you need a governance framework that satisfies IATA, your auditors, and your passengers.',
    date: 'April 2026', readTime: 9, featured: false,
  },
  {
    slug: 'databricks-aviation-lakehouse',
    category: 'Data Engineering',
    title: 'Building the Aviation Data Lakehouse: Lessons from 7 Airline Deployments',
    excerpt: 'PSS schemas, GDS data structures, and irregular ops telemetry — what makes aviation data engineering categorically different.',
    date: 'April 2026', readTime: 14, featured: false,
  },
  {
    slug: 'zrtf-tpf-testing-revolution',
    category: 'TPF Modernization',
    title: 'How z/RTF Turned 4 Releases Per Year Into 48 — Without a Single Production Incident',
    excerpt: "The story behind TSI's real-time test framework for z/TPF, and what happened when airlines finally had automated regression coverage.",
    date: 'March 2026', readTime: 10, featured: false,
  },
]

export default function InsightsPage(): JSX.Element {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? INSIGHTS
    : INSIGHTS.filter((i) => i.category === activeCategory)

  const [featured, ...rest] = filtered.length > 0 ? filtered : INSIGHTS

  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-12 pb-16 border-b border-border">
        <div className="container-site">
          <ScrollReveal>
            <div className="section-label">TSI Insights</div>
            <h1 className="section-title mb-3">Thought Leadership from the Field.</h1>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.8] max-w-xl">
              Practical perspectives from TSI practitioners — not vendor content, but engineering insight from teams
              running mission-critical systems every day.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Category filter */}
      <div className="bg-light border-b border-border py-4 sticky top-16 z-30 backdrop-blur-sm">
        <div className="container-site">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`text-[13.5px] font-semibold px-3.5 py-1.5 rounded-full border transition-colors duration-150 ${
                  activeCategory === cat
                    ? 'bg-navy text-white border-navy'
                    : 'border-border bg-white text-slate hover:border-navy hover:text-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container-site">
          {/* Featured — only show if it's marked featured or we're showing All */}
          {featured != null && (activeCategory === 'All' || filtered.length > 0) && (
            <ScrollReveal className="mb-8">
              <Link
                href={`/insights/${featured.slug}`}
                className="group card-base rounded-xl p-8 grid md:grid-cols-[1fr_200px] gap-8 items-center"
              >
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[12px] font-bold tracking-[1.2px] text-gold uppercase">{featured.category}</span>
                    <span className="text-[12px] text-muted">·</span>
                    <span className="text-[12px] text-muted">{featured.date}</span>
                    <span className="text-[12px] text-muted">·</span>
                    <span className="text-[12px] text-muted">{featured.readTime} min read</span>
                  </div>
                  <h2 className="text-[20px] font-bold text-navy leading-[1.35] mb-3 group-hover:text-navy/80">{featured.title}</h2>
                  <p className="text-[15px] text-muted leading-[1.75] mb-5">{featured.excerpt}</p>
                  <span className="text-[14.5px] font-bold text-navy border-b-2 border-gold pb-0.5">Read Article →</span>
                </div>
                <div className="hidden md:flex flex-col items-center gap-2">
                  <div className="w-full bg-light border border-border rounded-xl h-[130px] overflow-hidden relative">
                    <Image
                      src="/tsi-professional-services.png"
                      alt="Featured article"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          )}

          {/* Grid */}
          {rest.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {rest.map((item, i) => (
                <ScrollReveal key={item.slug} delay={i * 0.06}>
                  <Link href={`/insights/${item.slug}`} className="group card-base rounded-xl p-6 flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[12px] font-bold tracking-wider text-gold uppercase">{item.category}</span>
                      <span className="text-[12px] text-border">·</span>
                      <span className="text-[12px] text-muted">{item.readTime} min</span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-navy leading-[1.5] mb-3 flex-1 group-hover:text-navy/80">
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-muted leading-[1.6] mb-4 line-clamp-2">{item.excerpt}</p>
                    <div className="flex items-center justify-between text-[12.5px] text-muted pt-3 border-t border-border">
                      <span>{item.date}</span>
                      <span className="font-bold text-gold group-hover:text-gold/80">Read →</span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-[16px] text-muted">No articles in this category yet.</p>
              <button type="button" onClick={() => setActiveCategory('All')} className="btn-secondary mt-4 mx-auto">
                Show all articles
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaStrip />
    </>
  )
}
