import { upsert, log } from './client.mjs'

const INDUSTRIES = [
  {
    _id: 'industry-aviation',
    _type: 'industry',
    title: 'Aviation',
    slug: { _type: 'slug', current: 'aviation' },
    icon: '✈️',
    shortDescription: 'PSS, GDS, z/TPF, revenue management — TSI engineers who live and breathe airline systems.',
    headline: 'The Technology Partner That Speaks Airline.',
    subheadline: 'TSI serves Tier-1 and low-cost carriers with a team that understands PSS schemas, GDS distribution, IATA standards, and the operational reality of an airline that cannot stop.',
    overview: 'Aviation is the crucible of mission-critical technology. A reservation system that processes 10 billion transactions per year has zero tolerance for downtime, zero tolerance for data loss, and zero tolerance for a technology partner who needs a glossary. TSI has worked inside airline technology stacks for 36 years — from z/TPF core systems to modern data platforms, cloud infrastructure, and AI-powered operations. We speak airline natively.',
    challenges: [
      { _key: 'ch1', title: 'Legacy Core Systems', body: 'z/TPF and COBOL-based PSS platforms that power global operations — but resist modernization due to complexity and risk.' },
      { _key: 'ch2', title: 'Data Fragmentation', body: 'PSS, GDS, loyalty, cargo, ops, and finance data living in silos — making revenue management and customer insight impossible.' },
      { _key: 'ch3', title: 'Transformation Velocity', body: 'Competitors and NDC-native challengers moving faster — while legacy technology constrains release frequency and innovation.' },
      { _key: 'ch4', title: 'Talent Scarcity', body: 'z/TPF, COBOL, and airline domain expertise disappearing as practitioners retire — knowledge transfer urgent.' },
    ],
    solutions: [
      { _key: 'sl1', title: 'z/TPF Modernization & Tooling', body: 'Proprietary z/TPFGI, z/RTF, and z/QDC products transform your TPF environment — more releases, less risk, full observability.' },
      { _key: 'sl2', title: 'Airline Data Lakehouse', body: 'Unified Databricks or Snowflake platform ingesting PSS, GDS, loyalty, cargo, and ops data — for revenue management and AI.' },
      { _key: 'sl3', title: 'AI-Powered Operations', body: 'Irregular operations automation, predictive maintenance intelligence, and AI-driven ancillary revenue optimization.' },
      { _key: 'sl4', title: 'PSS API Modernization', body: 'REST/NDC API wrappers over TPF reservation systems — enabling NDC compliance and digital channel independence.' },
    ],
    stats: [
      { _key: 'st1', value: '36', suffix: '+', label: 'Years serving Tier-1 carriers' },
      { _key: 'st2', value: '10', suffix: 'B+', label: 'Airline transactions / year' },
      { _key: 'st3', value: '99', suffix: '.99%', label: 'PSS uptime SLA delivered' },
      { _key: 'st4', value: '12', suffix: '+', label: 'Airline clients globally' },
    ],
    caseStudies: [
      { _key: 'cs1', client: 'Global Network Carrier', challenge: 'TPF change frequency limited to 4 releases/year — NDC roadmap stalled. Revenue team had no unified data view.', result: 'z/RTF enabled 48 releases/year. Databricks lakehouse unified 7 data sources. Revenue reporting latency: 48h → 15 min.' },
      { _key: 'cs2', client: 'European Low-Cost Carrier', challenge: '$2.1M data centre bill, 3-week server provisioning, and zero automated testing for TPF changes.', result: 'AWS migration + z/RTF. Infrastructure cost −42%. TPF testing automated 85%. Server provisioning: 3 weeks → 4 minutes.' },
    ],
  },

  {
    _id: 'industry-banking',
    _type: 'industry',
    title: 'Banking',
    slug: { _type: 'slug', current: 'banking' },
    icon: '🏦',
    shortDescription: 'Core banking modernization, FSC, regulatory analytics, and AI — for institutions where every transaction is a promise.',
    headline: 'Technology That Earns the Trust of the Most Trusted Institutions.',
    subheadline: 'TSI serves retail, commercial, and digital banks with technology that satisfies regulators, delights customers, and scales with ambition — without betting the institution on a big-bang rewrite.',
    overview: 'Banking operates at the intersection of technology and trust. Every transaction is a promise. Every data breach is a headline. Every regulatory audit is a moment of accountability. TSI\'s banking practice is built on the principle that modernization in financial services must be incremental, demonstrable, and risk-managed. We have delivered core banking API wrappers, FSC implementations, AML analytics platforms, and cloud migrations — all without a single compliance incident.',
    challenges: [
      { _key: 'ch1', title: 'Core Banking Constraints', body: 'Temenos, FIS, Finastra, and COBOL-based cores that power the institution but throttle digital velocity.' },
      { _key: 'ch2', title: 'Regulatory Burden', body: 'BCBS 239, IFRS 9, AML, Basel IV, and open banking compliance consuming engineering capacity and constraining innovation.' },
      { _key: 'ch3', title: 'Digital Challenger Competition', body: 'Neo-banks and fintechs deploying features in days — while legacy architecture requires months for equivalent change.' },
      { _key: 'ch4', title: 'Data & AI Readiness', body: 'Transaction data locked in core banking silos — inaccessible to the ML models that could power credit, fraud, and personalisation.' },
    ],
    solutions: [
      { _key: 'sl1', title: 'Core Banking API Layer', body: 'REST/GraphQL API gateway over any core banking system — enabling digital channels to innovate independently of the core.' },
      { _key: 'sl2', title: 'Financial Services Cloud (FSC)', body: 'Salesforce FSC implementation with full core banking integration — relationship banking, onboarding, and wealth management.' },
      { _key: 'sl3', title: 'Regulatory Analytics Platform', body: 'BCBS 239-compliant data lineage, IFRS 9 expected credit loss models, and automated AML suspicious activity reporting.' },
      { _key: 'sl4', title: 'Banking AI & Fraud Intelligence', body: 'Real-time transaction anomaly detection, credit underwriting ML, and conversational AI for customer and ops channels.' },
    ],
    stats: [
      { _key: 'st1', value: '20', suffix: '+', label: 'Banking & lending clients served' },
      { _key: 'st2', value: '100', suffix: '%', label: 'PCI-DSS compliance maintained' },
      { _key: 'st3', value: '40', suffix: '%', label: 'Avg reduction in time-to-market' },
      { _key: 'st4', value: '0', suffix: '', label: 'Compliance incidents on TSI engagements' },
    ],
    caseStudies: [
      { _key: 'cs1', client: 'Tier-2 Retail Bank', challenge: 'Digital team blocked on core banking change requests taking 14 days. FSC had no integration to Temenos.', result: 'MuleSoft API layer + FSC integration. Digital team now deploys independently. Change cycle: 14 days → 2 days. Dual entry eliminated.' },
      { _key: 'cs2', client: 'Clearing Bank', challenge: 'BCBS 239 audit failure — data lineage undocumented across 14 core banking tables. SOC 2 audit failing on manual controls.', result: 'dbt + Collibra lineage + Azure compliance automation. BCBS 239 compliant in 16 weeks. SOC 2 Type II in 14 weeks.' },
    ],
  },

  {
    _id: 'industry-lending',
    _type: 'industry',
    title: 'Lending',
    slug: { _type: 'slug', current: 'lending' },
    icon: '💳',
    shortDescription: 'Loan origination, credit intelligence, compliance automation, and real-time decisioning for modern lenders.',
    headline: 'Lend Faster, Smarter, and with Confidence.',
    subheadline: 'TSI equips mortgage, auto, personal, and commercial lenders with real-time decisioning platforms, AI-powered credit intelligence, and compliant data infrastructure — from origination to servicing.',
    overview: 'The lending market is being repriced by speed. Borrowers who qualified for a loan 90 days ago may not qualify today. Lenders who decision in 48 hours are losing to those who decision in 90 seconds. TSI\'s lending practice builds the data pipelines, ML models, and API architectures that enable modern lenders to compete on speed and precision — while maintaining the regulatory compliance that protects the portfolio.',
    challenges: [
      { _key: 'ch1', title: 'Decisioning Speed', body: 'Credit decisioning taking 24–72 hours while competitors approve in real time. Borrower expectations set by digital-native lenders.' },
      { _key: 'ch2', title: 'Credit Risk Accuracy', body: 'Traditional FICO-based models failing to capture alternative credit signals — leaving creditworthy borrowers declined.' },
      { _key: 'ch3', title: 'Regulatory Compliance', body: 'CFPB, OCC, and FDIC requirements for fair lending, adverse action explanations, and BSA/AML documentation.' },
      { _key: 'ch4', title: 'Loan Origination Friction', body: 'Origination systems requiring manual document upload, human review, and 5-day processing cycles.' },
    ],
    solutions: [
      { _key: 'sl1', title: 'Real-Time Decisioning Platform', body: 'Streaming data pipelines (Kafka + Snowflake) and ML credit models delivering sub-90-second loan decisions.' },
      { _key: 'sl2', title: 'Alternative Credit Intelligence', body: 'Open banking data, cash flow analysis, and alternative data integration expanding the lendable population.' },
      { _key: 'sl3', title: 'AI Document Processing', body: 'Automated extraction from pay stubs, bank statements, and tax returns — eliminating manual underwriting touchpoints.' },
      { _key: 'sl4', title: 'Compliance & Fair Lending Analytics', body: 'Explainable AI for adverse action, disparate impact analysis, and automated HMDA/CRA reporting.' },
    ],
    stats: [
      { _key: 'st1', value: '90', suffix: 's',  label: 'Avg credit decision time post-implementation' },
      { _key: 'st2', value: '30', suffix: '%',  label: 'Increase in approval rate with alternative data' },
      { _key: 'st3', value: '60', suffix: '%',  label: 'Reduction in underwriting manual effort' },
      { _key: 'st4', value: '100', suffix: '%', label: 'Explainable AI compliance on adverse action' },
    ],
    caseStudies: [
      { _key: 'cs1', client: 'Regional Mortgage Lender', challenge: 'Loan origination analytics on overnight batch — credit decisions delayed 18 hours, losing borrowers to faster competitors.', result: 'Kafka + Snowflake real-time pipeline. Decisions in < 90 seconds. Pull-through rate improved 28% in first quarter.' },
      { _key: 'cs2', client: 'Consumer Finance Company', challenge: 'Compliance team unable to produce CFPB-required adverse action explanations for ML model decisions — regulatory risk.', result: 'SHAP-based explainability layer on all credit models. 100% adverse action compliance. Regulator audit passed first attempt.' },
    ],
  },
]

export async function seedIndustries() {
  log('  → Seeding 3 industry documents…')
  for (const ind of INDUSTRIES) {
    await upsert(ind)
    log(`    ✓ ${ind.title}`)
  }
  log('  ✓ All industries seeded')
}
