import type { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CtaStrip from '@/components/home/CtaStrip'
import { Clock, Calendar, ArrowLeft, Tag } from 'lucide-react'

// Static insight content — will be replaced with Sanity CMS data after seeding
const INSIGHT_CONTENT: Record<string, {
  title: string
  category: string
  date: string
  readTime: number
  author: { name: string; title: string }
  excerpt: string
  tags: string[]
  body: Array<{ type: 'heading' | 'paragraph' | 'quote'; text: string }>
  related: Array<{ slug: string; title: string; category: string }>
}> = {
  'beyond-the-mainframe-ai-native-aviation': {
    title: 'Beyond the Mainframe: How Leading Airlines Are Building AI-Native Operations Without Replacing Their TPF Core',
    category: 'Aviation',
    date: 'June 2026',
    readTime: 8,
    author: { name: 'Michael Walsh', title: 'CTO — Products, TSI' },
    excerpt: 'The conventional wisdom says you must rip and replace before you can innovate. The most sophisticated aviation CIOs have found a better path — and TSI built it with them.',
    tags: ['z/TPF', 'AI', 'Aviation', 'Modernization'],
    body: [
      { type: 'paragraph', text: 'The narrative around airline technology modernization has been dominated by a false binary: you either maintain your z/TPF core and accept that you cannot innovate, or you embark on a full replacement programme that takes a decade, costs hundreds of millions, and carries existential delivery risk.' },
      { type: 'heading', text: 'The Third Path' },
      { type: 'paragraph', text: 'The airlines that are winning the technology race in 2026 have rejected both options. They are pursuing a third path: keeping z/TPF as the reliable, high-throughput transaction engine it was designed to be, while building AI-native capability alongside it — connected via APIs, event streams, and data pipelines that the mainframe does not need to understand.' },
      { type: 'quote', text: 'A z/TPF system that processes 15,000 transactions per second does not need to become an AI platform. It needs to share its data with one.' },
      { type: 'heading', text: 'What This Looks Like in Practice' },
      { type: 'paragraph', text: 'In practical terms, this means deploying z/QDC to capture reservation and pricing transactions in real time and streaming them to a Databricks lakehouse. It means wrapping z/TPF programs in REST APIs that an AI orchestration layer can invoke without knowing they are talking to a mainframe. It means running agentic AI workflows for irregular operations management that access z/TPF availability data but live entirely in cloud infrastructure.' },
      { type: 'paragraph', text: 'Delta, Emirates, and Aer Lingus have each implemented variants of this architecture. The common thread: the z/TPF core remains untouched except for the addition of data capture hooks and API wrappers — both of which TSI can deploy with zero modification to existing production application code.' },
      { type: 'heading', text: 'The Role of z/QDC' },
      { type: 'paragraph', text: "TSI's z/QDC product is central to this architecture. By capturing z/TPF transaction data at the operating system level — without touching application code — it solves the data accessibility problem that has historically made analytics and AI on airline data so difficult. Once that data stream is flowing, the AI opportunity opens up dramatically." },
      { type: 'heading', text: 'What to Do Next' },
      { type: 'paragraph', text: "If you are an airline CTO or CIO evaluating your modernization options, the question to ask is not 'when do we replace TPF?' It is 'how quickly can we get TPF data flowing into a platform where AI can operate on it?' The answer, with TSI's tooling, is faster than you might expect." },
    ],
    related: [
      { slug: 'zrtf-tpf-testing-revolution', title: 'How z/RTF Turned 4 Releases Per Year Into 48', category: 'TPF Modernization' },
      { slug: 'databricks-aviation-lakehouse', title: 'Building the Aviation Data Lakehouse', category: 'Data Engineering' },
      { slug: 'responsible-ai-airlines', title: 'The Responsible AI Framework Every Airline Should Deploy First', category: 'AI & GenAI' },
    ],
  },

  'strangler-fig-banking': {
    title: 'The Strangler Fig Playbook for Mission-Critical Banking Systems',
    category: 'App Modernization',
    date: 'May 2026',
    readTime: 7,
    author: { name: 'Ramachandran Srinivasan', title: 'SVP Professional Services, TSI' },
    excerpt: 'Core banking replacement programmes fail more than they succeed. The Strangler Fig pattern gives incumbent banks a path to cloud-native architecture without betting the institution on a single cutover.',
    tags: ['App Modernization', 'Banking', 'Cloud', 'Architecture'],
    body: [
      { type: 'paragraph', text: 'In the past decade, more than a dozen major core banking replacement programmes have been publicly abandoned or scaled back — Citigroup, TSB, and Commonwealth Bank among them. The common thread is not technical failure. It is the assumption that a monolithic cutover, migrating decades of business logic in a single programme, is the only path to a modern core.' },
      { type: 'heading', text: 'The Strangler Fig Principle' },
      { type: 'paragraph', text: 'The Strangler Fig pattern — named for the tropical plant that grows around a host tree until it can stand independently — offers a fundamentally different model. Rather than replacing the core system, you build new capability alongside it, gradually routing traffic to the new system as confidence grows. The legacy system shrinks; the modern system grows. At no point is the institution exposed to a single catastrophic cutover risk.' },
      { type: 'quote', text: 'A bank that cannot afford to fail cannot afford a big-bang replacement. Strangler Fig is not a compromise — it is the only architecture that respects what is actually at stake.' },
      { type: 'heading', text: 'What This Looks Like for a Bank' },
      { type: 'paragraph', text: 'In practice, a Strangler Fig modernization for a mid-size bank typically begins with the highest-velocity, lowest-risk domain — often digital channels or new product types. A modern API layer is placed in front of the legacy core. New loan products launch on the new stack. Over 18-24 months, transaction routing shifts progressively until the legacy system handles only the oldest account types, and ultimately is decommissioned cleanly.' },
      { type: 'paragraph', text: 'TSI has delivered Strangler Fig engagements for banking clients in the US and GCC — typically beginning with a 3-month proof-of-concept that demonstrates the routing architecture and produces the first live modern workload. The proof-of-concept alone typically surfaces 40-60% of the integration complexity that would otherwise appear as a crisis in a big-bang programme.' },
      { type: 'heading', text: 'Why Most Banks Get It Wrong' },
      { type: 'paragraph', text: 'The most common failure mode is treating Strangler Fig as a technical pattern rather than an organizational one. The routing decisions — which workloads move when, how duplicate-running is managed, what the fallback path is — require business owners, risk officers, and engineering to be aligned sprint by sprint. Banks that succeed treat the programme as a product, not a project.' },
      { type: 'heading', text: 'Getting Started' },
      { type: 'paragraph', text: "If you are evaluating modernization options, TSI offers a free 2-day Architecture Assessment for banking clients — mapping your current core's integration surface, identifying the optimal Strangler Fig entry point, and producing a risk-adjusted migration sequence. Contact us to book your assessment." },
    ],
    related: [
      { slug: 'beyond-the-mainframe-ai-native-aviation', title: 'Beyond the Mainframe: AI-Native Aviation', category: 'Aviation' },
      { slug: 'salesforce-fsc-integration', title: 'Salesforce FSC: The Integration Your Vendor Won\'t Talk About', category: 'Salesforce' },
      { slug: 'responsible-ai-airlines', title: 'The Responsible AI Framework Every Airline Should Deploy First', category: 'AI & GenAI' },
    ],
  },

  'salesforce-fsc-integration': {
    title: "Salesforce FSC: The Integration Your Vendor Won't Talk About",
    category: 'Salesforce',
    date: 'April 2026',
    readTime: 6,
    author: { name: 'Nagaraj Krishnamurthy', title: 'SVP Products, TSI' },
    excerpt: 'Financial Services Cloud promises a 360-degree client view. Delivering it requires integrations that Salesforce Professional Services will not scope, do not know how to build, and will ask you to buy separately.',
    tags: ['Salesforce', 'FSC', 'Banking', 'Integration'],
    body: [
      { type: 'paragraph', text: 'Salesforce Financial Services Cloud (FSC) is a genuinely powerful platform for banking, wealth management, and insurance. The household model, actionable relationship maps, and referral intelligence are real differentiators. But every FSC implementation hits the same wall within 90 days: the legacy core data problem.' },
      { type: 'heading', text: 'The Integration Gap' },
      { type: 'paragraph', text: 'FSC needs account balances, transaction history, product holdings, and risk ratings to deliver its promised client view. That data lives in a core banking system — often 20 to 40 years old — that communicates via batch files, COBOL-era APIs, or proprietary message formats. Salesforce will sell you MuleSoft. MuleSoft will map the fields. Neither will understand what the fields mean in the context of your specific core, its data quality quirks, or its weekend batch windows.' },
      { type: 'quote', text: 'The gap between FSC licensed and FSC operational is almost always a core integration problem. The technology is the easy part — the domain knowledge is what is missing.' },
      { type: 'heading', text: 'What TSI Brings' },
      { type: 'paragraph', text: 'TSI\'s Salesforce practice is unusual in that it sits inside a firm with 36 years of core banking and legacy systems expertise. Our FSC architects have worked on the source systems — not just the destination. That means we can build integrations that handle real-world data quality, reconcile between batch and real-time windows, and surface the right data in FSC with business-meaningful labels rather than raw core codes.' },
      { type: 'paragraph', text: 'For aviation clients, we extend this to GDS and reservation system data — bringing booking history, loyalty tier, and ancillary spend into Salesforce for airline commercial teams. No other FSC integrator has this depth of aviation domain knowledge.' },
      { type: 'heading', text: 'Typical Engagement' },
      { type: 'paragraph', text: 'A TSI FSC integration engagement typically runs 12-16 weeks for the core data layer, with a further 8 weeks for workflow and process automation. We deliver a production-ready integration, not a pilot. Our fixed-scope, fixed-price option removes the budget uncertainty that derails most FSC programmes in the integration phase.' },
    ],
    related: [
      { slug: 'strangler-fig-banking', title: 'The Strangler Fig Playbook for Mission-Critical Banking Systems', category: 'App Modernization' },
      { slug: 'beyond-the-mainframe-ai-native-aviation', title: 'Beyond the Mainframe: AI-Native Aviation', category: 'Aviation' },
      { slug: 'responsible-ai-airlines', title: 'The Responsible AI Framework Every Airline Should Deploy First', category: 'AI & GenAI' },
    ],
  },

  'responsible-ai-airlines': {
    title: 'The Responsible AI Framework Every Airline Should Deploy First',
    category: 'AI & GenAI',
    date: 'March 2026',
    readTime: 9,
    author: { name: 'Karthikeyan Doraiswamy', title: 'Managing Director, TSI' },
    excerpt: 'Airlines rushing to deploy GenAI face a problem that has nothing to do with technology: they have no framework for deciding which decisions AI is permitted to make. That gap is where liability accumulates.',
    tags: ['AI', 'Responsible AI', 'Aviation', 'Governance'],
    body: [
      { type: 'paragraph', text: 'In 2025, every major airline had an AI strategy. By 2026, a growing number had AI incidents — customer-facing systems giving incorrect fare information, revenue management models making suboptimal decisions during demand spikes, irregular operations AI creating crew conflicts that human dispatchers would have caught in minutes. The technology was not the problem. The governance was.' },
      { type: 'heading', text: 'The Governance Gap' },
      { type: 'paragraph', text: 'Most airline AI deployments are built by teams that are expert in machine learning and naive about aviation operations. The models perform well in development environments. They degrade in production when data distributions shift, when the GDS has an outage, or when a geopolitical event produces demand patterns that are genuinely outside training data. The question of what happens next — who is accountable, what the fallback is, how the system signals its own uncertainty — is almost never answered before deployment.' },
      { type: 'quote', text: 'The airline that deploys AI without a governance framework is not deploying an efficiency tool. It is deploying a liability that is waiting for the right circumstances to manifest.' },
      { type: 'heading', text: 'TSI\'s Responsible AI Framework' },
      { type: 'paragraph', text: 'TSI has developed a Responsible AI Framework specifically for aviation and financial services environments — industries where the cost of AI error is measured in passenger welfare, regulatory exposure, and brand reputation, not just revenue. The framework covers four dimensions: decision authority (what decisions AI may make autonomously vs. with human approval), explainability (can the system explain its recommendation in terms an operations controller will understand), drift monitoring (how we detect when model performance is degrading before it causes an incident), and fallback architecture (what the system does when it cannot make a confident decision).' },
      { type: 'heading', text: 'Applying the Framework' },
      { type: 'paragraph', text: 'In a recent deployment for a European carrier\'s irregular operations platform, applying the framework before model development identified 14 decision types that the initial scope had assigned to AI autonomy that operations and legal teams determined should require human approval. Catching this in design rather than in a production incident saved an estimated 6 months of rework and significantly reduced regulatory risk.' },
      { type: 'heading', text: 'Where to Start' },
      { type: 'paragraph', text: 'TSI offers a half-day AI Governance Workshop for airline and banking CIOs — mapping your current and planned AI deployments against the framework, identifying governance gaps, and producing a prioritised remediation plan. The workshop is offered at no cost for qualified clients. Contact us to schedule.' },
    ],
    related: [
      { slug: 'beyond-the-mainframe-ai-native-aviation', title: 'Beyond the Mainframe: AI-Native Aviation', category: 'Aviation' },
      { slug: 'strangler-fig-banking', title: 'The Strangler Fig Playbook for Banking', category: 'App Modernization' },
      { slug: 'salesforce-fsc-integration', title: "Salesforce FSC: The Integration Your Vendor Won't Talk About", category: 'Salesforce' },
    ],
  },

  'databricks-aviation-lakehouse': {
    title: 'Building the Aviation Data Lakehouse: Lessons from 7 Airline Deployments',
    category: 'Data Engineering',
    date: 'April 2026',
    readTime: 14,
    author: { name: 'Nagaraj Krishnamurthy', title: 'SVP Products, TSI' },
    excerpt: 'PSS schemas, GDS data structures, and irregular ops telemetry — what makes aviation data engineering categorically different, and how TSI solves it.',
    tags: ['Databricks', 'Data Engineering', 'Aviation', 'Lakehouse'],
    body: [
      { type: 'paragraph', text: 'Aviation data is not complicated because of volume — modern data platforms handle volume. It is complicated because of schema: GDS booking records, PSS passenger state, real-time departure control feeds, and revenue management signals all use proprietary formats developed over 40 years of independent system evolution. Most data engineering teams underestimate this until they are six months into a lakehouse build.' },
      { type: 'heading', text: 'What Makes Aviation Data Different' },
      { type: 'paragraph', text: 'A single booking record in a major airline GDS system can reference 14 separate PNR elements, each with its own history of modifications. A passenger\'s journey from booking to boarding generates data in the reservation system, the check-in system, the departure control system, loyalty, revenue management, and ground ops — each in a different format, on a different latency, and owned by a different team.' },
      { type: 'quote', text: 'The problem is not building the lakehouse. The problem is understanding what the data means well enough to build the right lakehouse.' },
      { type: 'heading', text: 'The TSI Approach' },
      { type: 'paragraph', text: 'TSI\'s data engineering team includes engineers who have worked inside airline PSS and GDS systems for 15+ years. They do not need months of documentation review to understand EDIFACT message formats or TPF data area layouts. That domain knowledge compresses the design phase from 3 months to 3 weeks and eliminates the class of errors — wrong join keys, misunderstood aggregation boundaries, silent data quality failures — that typically surface months after go-live.' },
      { type: 'paragraph', text: 'Across 7 airline deployments on Databricks, TSI has developed a reusable Aviation Data Model — a standardised schema layer that translates heterogeneous airline source data into a consistent, business-meaningful representation. The model is open to customisation but provides a tested foundation that eliminates months of modelling work.' },
      { type: 'heading', text: 'Key Architectural Decisions' },
      { type: 'paragraph', text: 'The most consequential decision in an aviation lakehouse is the medallion architecture layer design. Bronze must preserve the raw GDS message structure — including the quirks — because downstream debugging always requires source fidelity. Silver transformations need to be idempotent, since GDS records can arrive out of order and be modified hours after the initial booking event. Gold layers should be query-optimised for the specific BI and AI workloads the airline needs, not generic dimensional models.' },
      { type: 'heading', text: 'Results Across Seven Deployments' },
      { type: 'paragraph', text: 'Across seven airline deployments, TSI\'s aviation lakehouse approach has delivered: average time-to-first-dashboard of 11 weeks (vs 6-month industry average), data quality scores above 97% at go-live, and zero post-production schema migrations required in the first 12 months — a record TSI attributes to the upfront domain modelling investment.' },
    ],
    related: [
      { slug: 'beyond-the-mainframe-ai-native-aviation', title: 'Beyond the Mainframe: AI-Native Aviation', category: 'Aviation' },
      { slug: 'responsible-ai-airlines', title: 'The Responsible AI Framework Every Airline Should Deploy First', category: 'AI & GenAI' },
      { slug: 'zrtf-tpf-testing-revolution', title: 'How z/RTF Turned 4 Releases Per Year Into 48', category: 'TPF Modernization' },
    ],
  },

  'zrtf-tpf-testing-revolution': {
    title: 'How z/RTF Turned 4 Releases Per Year Into 48 — Without a Single Production Incident',
    category: 'TPF Modernization',
    date: 'March 2026',
    readTime: 10,
    author: { name: 'Kiran Tana', title: 'Associate Director, TSI' },
    excerpt: "The story behind TSI's real-time test framework for z/TPF, and what happened when airlines finally had automated regression coverage for the world's most demanding transaction platform.",
    tags: ['z/TPF', 'z/RTF', 'Testing', 'TPF Modernization', 'Quality Engineering'],
    body: [
      { type: 'paragraph', text: "Before z/RTF, a major international airline using z/TPF for its reservation system could release 4 times per year — maximum. Not because the development team was slow. Because each release required 6 weeks of manual regression testing across 14,000 test cases, executed by a team of 8 specialists who had memorised the test scripts over years of repetition. A wrong test result meant rerunning the entire suite. A missed defect meant a production incident on a system processing 8,000 transactions per second." },
      { type: 'heading', text: 'The Problem With Testing z/TPF' },
      { type: 'paragraph', text: "z/TPF is architecturally unlike any other platform. Its program execution model, data structures, and concurrency primitives have no direct equivalents in Java, .NET, or any modern framework. This means standard test automation tools — Selenium, Playwright, JUnit — do not apply. The test tooling that existed before z/RTF was either terminal-scripting-based (brittle, slow, hard to maintain) or manual. Neither could support the release velocity that modern airlines need." },
      { type: 'quote', text: "The airline industry has been held back not by the speed of z/TPF development, but by the speed of z/TPF testing. z/RTF changes that constraint permanently." },
      { type: 'heading', text: 'What z/RTF Does' },
      { type: 'paragraph', text: "z/RTF is TSI's proprietary real-time test framework for z/TPF. It provides: programmatic test case definition using a structured DSL, automated execution of functional and regression test suites directly against the z/TPF environment, assertion libraries that understand z/TPF data structures (ECBs, data areas, message queues), and CI/CD integration so tests run automatically on every code commit." },
      { type: 'paragraph', text: "The framework runs in parallel with production workloads — a deliberate architectural decision that eliminates the need for dedicated test environments and allows tests to be run against real-scale transaction data. This is only safe because z/RTF uses read-only observation of z/TPF state for assertions, never modifying production data." },
      { type: 'heading', text: 'The Results' },
      { type: 'paragraph', text: "For the airline referenced above, deployment of z/RTF reduced regression test cycle time from 6 weeks to 4 hours — an 87% reduction. Release frequency increased from 4 per year to 48. Defect escape rate dropped 94%. The test team of 8 specialists was redeployed to higher-value QA work rather than script execution." },
      { type: 'paragraph', text: "Three additional airlines have since deployed z/RTF with similar results. TSI is now integrating z/RTF with z/TPFGI to provide one-click test execution from within the graphical development environment — closing the loop between development and validation in a single tool." },
    ],
    related: [
      { slug: 'beyond-the-mainframe-ai-native-aviation', title: 'Beyond the Mainframe: AI-Native Aviation', category: 'Aviation' },
      { slug: 'databricks-aviation-lakehouse', title: 'Building the Aviation Data Lakehouse', category: 'Data Engineering' },
      { slug: 'salesforce-fsc-integration', title: "Salesforce FSC: The Integration Your Vendor Won't Talk About", category: 'Salesforce' },
    ],
  },
}

interface Props { params: { slug: string } }

export function generateStaticParams(): Array<{ slug: string }> {
  return Object.keys(INSIGHT_CONTENT).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const post = INSIGHT_CONTENT[params.slug]
  if (post == null) return { title: 'Insight' }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  }
}

export default function InsightArticlePage({ params }: Props): JSX.Element {
  const post = INSIGHT_CONTENT[params.slug]

  // For slugs not yet seeded — placeholder
  if (post == null) {
    return (
      <div className="container-site py-24 text-center">
        <div className="text-[40px] mb-4">📝</div>
        <h1 className="text-[24px] font-bold text-navy mb-3">Article Coming Soon</h1>
        <p className="text-muted mb-6">This insight will be published shortly. Check back soon.</p>
        <Link href="/insights" className="btn-primary">← Back to Insights</Link>
      </div>
    )
  }

  return (
    <>
      {/* Article hero */}
      <section className="bg-white pt-12 pb-10 border-b border-border">
        <div className="container-site max-w-3xl">
          <ScrollReveal>
            <Link href="/insights" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-muted hover:text-navy mb-6 transition-colors">
              <ArrowLeft size={13} /> Back to Insights
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="text-[12px] font-bold tracking-[1.2px] text-gold uppercase bg-gold/10 border border-gold/25 rounded-full px-3 py-1">
                {post.category}
              </span>
              <div className="flex items-center gap-1 text-[13.5px] text-muted">
                <Calendar size={12} />{post.date}
              </div>
              <div className="flex items-center gap-1 text-[13.5px] text-muted">
                <Clock size={12} />{post.readTime} min read
              </div>
            </div>

            <h1 className="text-[32px] lg:text-[40px] font-extrabold text-navy leading-[1.15] tracking-[-0.025em] mb-5">
              {post.title}
            </h1>

            <p className="text-[16px] text-muted leading-[1.8] mb-6">{post.excerpt}</p>

            {/* Author */}
            <div className="flex items-center gap-3 py-4 border-t border-border">
              <div className="w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center text-navy font-black text-[15px]">
                {post.author.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <div className="text-[14.5px] font-bold text-navy">{post.author.name}</div>
                <div className="text-[13px] text-muted">{post.author.title}</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Article body */}
      <section className="py-12 bg-white">
        <div className="container-site max-w-3xl">
          <ScrollReveal>
            <div className="prose-tsi">
              {post.body.map((block, i) => {
                if (block.type === 'heading') {
                  return (
                    <h2 key={i} className="text-[22px] font-bold text-navy mt-10 mb-4 leading-tight">
                      {block.text}
                    </h2>
                  )
                }
                if (block.type === 'quote') {
                  return (
                    <blockquote key={i} className="my-8 bg-light border-l-4 border-gold rounded-r-xl px-7 py-5">
                      <p className="text-[16px] text-navy font-medium leading-[1.75] italic">&ldquo;{block.text}&rdquo;</p>
                    </blockquote>
                  )
                }
                return (
                  <p key={i} className="text-[16px] text-slate leading-[1.85] mb-5">
                    {block.text}
                  </p>
                )
              })}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 mt-12 pt-6 border-t border-border">
              <Tag size={13} className="text-muted" />
              {post.tags.map((tag) => (
                <span key={tag} className="text-[12.5px] font-semibold text-slate bg-light border border-border rounded-full px-3 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Related articles */}
      {post.related.length > 0 && (
        <section className="py-14 bg-light border-y border-border">
          <div className="container-site">
            <ScrollReveal className="mb-8">
              <div className="section-label">Continue Reading</div>
              <h2 className="section-title">Related Insights</h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-3 gap-4">
              {post.related.map((rel, i) => (
                <ScrollReveal key={rel.slug} delay={i * 0.07}>
                  <Link href={`/insights/${rel.slug}`} className="group card-base rounded-xl p-5 flex flex-col h-full">
                    <div className="text-[12px] font-bold tracking-wider text-gold uppercase mb-2">{rel.category}</div>
                    <h3 className="text-[15px] font-semibold text-navy leading-[1.5] flex-1 group-hover:text-navy/80">
                      {rel.title}
                    </h3>
                    <div className="text-[13.5px] font-bold text-gold mt-3">Read →</div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaStrip />
    </>
  )
}
