export interface IndustryPageData {
  icon: string
  title: string
  headline: string
  subheadline: string
  overview: string
  clients: string[]
  challenges: Array<{ title: string; body: string }>
  solutions: Array<{ title: string; body: string; serviceSlug: string; serviceIcon: string }>
  stats: Array<{ value: string; label: string }>
  caseStudies: Array<{ client: string; challenge: string; result: string; metrics: string[] }>
}

export const INDUSTRY_DATA: Record<string, IndustryPageData> = {
  aviation: {
    icon: '✈️',
    title: 'Aviation & Travel',
    headline: 'Technology Partner to the World\'s Most Demanding Airlines.',
    subheadline: 'TSI has engineered the backbone of aviation for 36 years — from z/TPF reservations systems processing billions of transactions to AI-driven ops platforms that keep aircraft in the air.',
    overview: 'Aviation is the most demanding technology environment in the world. Reservation systems process thousands of transactions per second with sub-millisecond response requirements. Irregular operations unfold in real time across 200 airports. Revenue management decisions are made against 18 months of demand signals. TSI has operated in this environment since before online booking existed — and our engineering culture reflects that standard.',
    clients: ['DELTA', 'EMIRATES', 'AER LINGUS', 'AIR NEW ZEALAND', 'TURKISH AIRLINES', 'SABRE'],
    challenges: [
      { title: 'Legacy z/TPF Modernization Risk', body: 'Modifying reservation systems that process 10,000+ transactions per second requires zero-defect engineering. TSI has delivered this for 36 years.' },
      { title: 'Data Fragmentation Across Silos', body: 'PSS, GDS, loyalty, cargo, finance, and ops data living in separate systems — preventing unified revenue intelligence.' },
      { title: 'AI Adoption Without Disruption', body: 'Airlines need AI in operations, revenue management, and customer service — but cannot afford disruption to core booking systems.' },
      { title: 'Digital Transformation at Scale', body: 'Modernizing customer-facing and ops-facing applications while keeping the mainframe backbone stable and compliant.' },
    ],
    solutions: [
      { title: 'z/TPF Core Modernization', body: 'Incremental modernization with zero downtime. z/TPFGI, z/RTF, and API wrapping extend your TPF investment.', serviceSlug: 'tpf-modernization', serviceIcon: '⭐' },
      { title: 'Aviation Data Lakehouse', body: 'Unified analytics on Databricks — PSS, GDS, loyalty, and ops data in one governed platform.', serviceSlug: 'data-engineering', serviceIcon: '⚙️' },
      { title: 'Airline AI & Operations Intelligence', body: 'Irregular ops AI, demand forecasting, and customer service automation trained on aviation-specific data.', serviceSlug: 'ai-generative-ai', serviceIcon: '🤖' },
      { title: 'Quality Engineering for Aviation', body: 'Automated regression, performance, and z/RTF test frameworks ensuring zero-defect releases on mission-critical reservation systems.', serviceSlug: 'quality-engineering', serviceIcon: '✅' },
    ],
    stats: [
      { value: '36+', label: 'Years in aviation technology' },
      { value: '10B+', label: 'Airline transactions processed annually' },
      { value: '99.99%', label: 'Uptime across aviation engagements' },
      { value: '6', label: 'Of the world\'s top 20 airlines served' },
    ],
    caseStudies: [
      { client: 'Delta Air Lines', challenge: 'z/TPF regression testing limiting releases to 4 per year — innovation velocity unacceptable for a top-3 global carrier.', result: 'z/RTF automated test framework deployed. Releases: 4 → 18 per year. Zero production incidents post-implementation.', metrics: ['18 releases/year', '0 production incidents', '85% test automation'] },
      { client: 'Aer Lingus', challenge: 'Passenger data fragmented across PSS, loyalty, and operational systems — revenue team working with 48-hour-old data.', result: 'Data lakehouse on Databricks unified all sources. Revenue intelligence now real-time. Yield improvement attributed to analytics: 6%.', metrics: ['Real-time revenue data', '+6% yield improvement', '48hr → 15min reporting'] },
    ],
  },

  banking: {
    icon: '🏦',
    title: 'Banking & Financial Services',
    headline: 'Mission-Critical Engineering for Systems Where Every Millisecond Has a Price.',
    subheadline: 'TSI delivers AI, data platforms, application modernization, and Salesforce FSC for banks and financial institutions — with the regulatory compliance and audit-readiness built in from the start.',
    overview: 'Banking technology failures make headlines. TSI operates in financial services with that awareness — engineering systems that are not just functionally correct but operationally bulletproof. Our banking practice spans core banking integration, regulatory data platforms, AI-powered risk intelligence, and CRM transformation — all delivered with SOC 2, PCI-DSS, and BCBS 239 compliance as baseline requirements, not afterthoughts.',
    clients: ['CITIBANK', 'AMERICAN EXPRESS', 'TIER-1 US BANKS', 'REGIONAL BANKS'],
    challenges: [
      { title: 'Regulatory Data Complexity', body: 'BCBS 239, IFRS 9, and AML/KYC requirements demand data lineage, quality, and auditability at a standard most data teams are not built for.' },
      { title: 'Core Banking Integration', body: 'Digital and CRM investments fail to deliver because they cannot connect to core banking systems in real time.' },
      { title: 'AI Risk & Governance', body: 'AI adoption in banking faces explainability, bias, and model risk management requirements that generic AI vendors do not address.' },
      { title: 'Legacy Modernization Risk', body: 'Core banking systems cannot be taken offline. Modernization must be incremental — and every change requires zero defects.' },
    ],
    solutions: [
      { title: 'Regulatory Data Platform', body: 'BCBS 239-compliant lakehouse with data lineage, quality SLAs, and automated regulatory reporting.', serviceSlug: 'data-engineering', serviceIcon: '⚙️' },
      { title: 'Quality Engineering for Banking', body: 'Shift-left QA, automated regression, and performance engineering for high-volume banking applications — compliance-ready from day one.', serviceSlug: 'quality-engineering', serviceIcon: '✅' },
      { title: 'AI for Risk & Compliance', body: 'AI-powered AML screening, fraud detection, and credit scoring with full explainability and model risk documentation.', serviceSlug: 'ai-generative-ai', serviceIcon: '🤖' },
      { title: 'Core Banking Modernization', body: 'API layer and strangler-fig decomposition — exposing core banking capabilities to digital and CRM without rewriting the core.', serviceSlug: 'app-modernization', serviceIcon: '🔧' },
    ],
    stats: [
      { value: '25+', label: 'Banking and financial services clients' },
      { value: '100%', label: 'PCI-DSS compliance across all engagements' },
      { value: '40%', label: 'Average MTTR improvement post ServiceNow ITSM' },
      { value: '0', label: 'Regulatory audit failures on TSI-delivered platforms' },
    ],
    caseStudies: [
      { client: 'Regional US Bank', challenge: 'AML compliance team processing 50,000 alerts per month manually — 80% false positive rate consuming 12 FTE hours daily.', result: 'AI-powered alert triage deployed on AWS Bedrock. False positive rate: 80% → 22%. 8 FTE redeployed to higher-value investigations.', metrics: ['80% → 22% false positives', '8 FTE redeployed', '$1.4M annual savings'] },
      { client: 'Mid-Market Bank', challenge: 'Salesforce FSC implemented by previous SI with zero core banking integration — dual data entry, no single client view.', result: 'MuleSoft integration connected FSC to Temenos T24 in real time. Dual entry eliminated. Relationship managers now have true 360-degree client view.', metrics: ['Zero dual entry', 'Real-time core banking data', '40% faster client onboarding'] },
    ],
  },

  'travel-hospitality': {
    icon: '🏨',
    title: 'Travel & Hospitality',
    headline: 'Technology for the Entire Travel Ecosystem — Beyond the Airline.',
    subheadline: 'TSI brings 36 years of travel industry depth to hotels, OTAs, travel management companies, and hospitality groups — building the data platforms, AI capabilities, and modern applications that the sector demands.',
    overview: 'Travel and hospitality technology is uniquely complex. Guest data lives across PMS, CRS, loyalty, OTA channels, and in-stay systems. Revenue management operates across thousands of room-nights and rate classes simultaneously. Customer expectations — set by the best digital experiences across any industry — are higher than ever. TSI partners with hospitality groups, OTAs, and travel technology providers to build the data infrastructure, AI capabilities, and modern applications that convert raw operational data into competitive advantage.',
    clients: ['MARRIOTT', 'TRAVELPORT', 'BRITISH AIRWAYS HOLIDAYS', 'GLOBAL OTAs', 'TRAVEL MANAGEMENT COMPANIES'],
    challenges: [
      { title: 'Fragmented Guest Data', body: 'Guest profiles fragmented across PMS, CRS, loyalty programmes, OTA channels, and F&B systems — no single view of the guest relationship.' },
      { title: 'Revenue Optimisation Complexity', body: 'Dynamic pricing across room types, channels, and booking windows requires real-time data pipelines and ML models most hospitality teams lack the platform for.' },
      { title: 'OTA Channel Dependency', body: 'Over-reliance on OTA channels driving commission costs and limiting direct relationship building with guests.' },
      { title: 'Operational Data Silos', body: 'Housekeeping, F&B, concierge, and maintenance systems generating operational data that never reaches revenue or marketing teams.' },
    ],
    solutions: [
      { title: 'Hospitality Data Lakehouse', body: 'PMS, CRS, POS, and loyalty data unified on a modern lakehouse — enabling real-time guest 360, revenue analytics, and AI personalisation.', serviceSlug: 'data-engineering', serviceIcon: '⚙️' },
      { title: 'AI Revenue Management', body: 'Dynamic pricing models, demand forecasting, and competitive rate intelligence — built on your own historical data, not generic benchmarks.', serviceSlug: 'ai-generative-ai', serviceIcon: '🤖' },
      { title: 'GDS & Channel Integration', body: 'Modern API layer connecting your CRS to GDS, OTA, and direct booking channels — real-time inventory and rate distribution at enterprise scale.', serviceSlug: 'app-modernization', serviceIcon: '🔧' },
      { title: 'Guest Analytics & Personalisation', body: 'Segment modelling, next-stay propensity, and personalised offer engines — turning loyalty data into incremental revenue.', serviceSlug: 'data-analytics', serviceIcon: '📊' },
    ],
    stats: [
      { value: '36+', label: 'Years in travel and hospitality technology' },
      { value: '12+', label: 'Hospitality and OTA clients served globally' },
      { value: '25%', label: 'Average direct booking uplift via personalisation programmes' },
      { value: '100%', label: 'GDS and OTA channel compliance maintained' },
    ],
    caseStudies: [
      { client: 'Global Hotel Group', challenge: 'Guest data across 200 properties stored in 14 separate PMS instances — revenue team unable to identify cross-property stay patterns or build loyalty segments.', result: 'Unified hospitality data lakehouse on Databricks ingesting all PMS, POS, and loyalty data. Cross-property guest 360 live within 90 days. Direct booking conversion improved 18% via personalised email campaigns.', metrics: ['18% direct booking uplift', '90-day implementation', 'Single guest view across 200 properties'] },
      { client: 'Regional OTA', challenge: 'Rate shopping and inventory management handled manually across 3,000 hotel partners — rate errors costing margin and customer trust.', result: 'Real-time GDS and direct connect API platform deployed. Automated rate parity monitoring and alert system. Rate error rate reduced from 4.2% to 0.1%.', metrics: ['4.2% → 0.1% rate error rate', 'Real-time inventory sync', '3,000 hotel partners connected'] },
    ],
  },
}
