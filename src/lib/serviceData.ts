import type { ServicePageData } from '@/components/services/ServicePageTemplate'

export const SERVICE_DATA: Record<string, ServicePageData> = {
  'ai-generative-ai': {
    icon: '🤖',
    title: 'AI & Generative AI',
    headline: 'From Proof-of-Concept to Production AI — at Enterprise Scale.',
    subheadline: 'TSI designs and deploys Agentic AI, RAG architectures, and LLM-powered operations for aviation and financial services — grounded in your data, governed by your risk framework.',
    overview: 'The AI opportunity in aviation and banking is not theoretical — it is operational. TSI helps enterprises move from AI exploration to revenue-generating AI products. Our approach starts with your data estate, your compliance constraints, and your existing systems. We build AI that integrates with your TPF core, your CRM, and your data lakehouse — not AI that lives in a PowerPoint.',
    capabilities: [
      { title: 'Agentic AI Workflows', body: 'Multi-agent orchestration using LangGraph and AutoGen for autonomous operations — from intelligent pricing to fraud response.' },
      { title: 'RAG & Knowledge Systems', body: 'Retrieval-Augmented Generation over your proprietary data. Secure, hallucination-mitigated, and domain-tuned.' },
      { title: 'LLM Integration & Fine-tuning', body: 'OpenAI GPT-4o, Anthropic Claude, AWS Bedrock, and Azure OpenAI — selected and fine-tuned for your domain.' },
      { title: 'AI-Powered Document Processing', body: 'Intelligent extraction from contracts, claim forms, passenger documents, and regulatory filings at scale.' },
      { title: 'Conversational AI & Co-pilots', body: 'Internal co-pilots for operations teams. Customer-facing AI for airline contact centres and banking self-service.' },
      { title: 'AI Governance & Risk Framework', body: 'Model cards, explainability dashboards, bias audits, and regulatory-ready AI documentation for FSB and IATA compliance.' },
    ],
    outcomes: [
      { metric: '60%', description: 'Reduction in document processing time for airline claims' },
      { metric: '40%', description: 'Faster fraud detection with AI-powered anomaly scoring' },
      { metric: '3x', description: 'Agent productivity improvement with AI co-pilot deployment' },
      { metric: '85%', description: 'First-contact resolution on AI-augmented customer service' },
    ],
    caseStudies: [
      { client: 'Major Gulf Carrier', industry: 'Aviation', challenge: 'Manual processing of 50,000+ irregular operations reports per quarter with 72-hour resolution times.', result: 'AI-powered triage and auto-routing reduced resolution time to 4 hours, saving $2.4M annually in operational costs.' },
      { client: 'Regional US Bank', industry: 'Banking', challenge: 'Compliance team spending 60% of time on manual document review for AML checks.', result: 'Deployed RAG-powered document intelligence — compliance team now handles 3x the volume in the same headcount.' },
    ],
    relatedServices: [
      { title: 'Data Engineering', slug: 'data-engineering', icon: '⚙️' },
      { title: 'Data & Analytics', slug: 'data-analytics', icon: '📊' },
      { title: 'App Dev & Modernization', slug: 'app-modernization', icon: '🔧' },
    ],
  },

  'data-engineering': {
    icon: '⚙️',
    title: 'Data Engineering & Platforms',
    headline: 'The Data Backbone Your AI and Analytics Strategy Demands.',
    subheadline: 'TSI builds enterprise-grade data lakehouses on Databricks, Snowflake, and dbt — purpose-engineered for the schema complexity and transaction volume of aviation and banking.',
    overview: 'Most data engineering projects fail not because of technology choices, but because the team does not understand the source systems. TSI\'s data engineers are aviation and banking domain practitioners first. They understand PSS schemas, GDS data structures, core banking tables, and ISO 20022 message formats — and they build pipelines that survive production without constant maintenance.',
    capabilities: [
      { title: 'Lakehouse Architecture', body: 'Modern Medallion architecture (Bronze/Silver/Gold) on Databricks or Snowflake. Delta Lake, Iceberg, and Apache Hudi supported.' },
      { title: 'Real-time Streaming Pipelines', body: 'Apache Kafka, AWS Kinesis, and Azure Event Hubs — for booking feeds, transaction streams, and operational telemetry.' },
      { title: 'dbt Transformation Layer', body: 'Modular, tested, and documented dbt models. Version-controlled SQL that your analytics team can trust.' },
      { title: 'Data Quality & Observability', body: 'Great Expectations, Monte Carlo, and custom DQ frameworks. Anomaly detection before it reaches your dashboard.' },
      { title: 'TPF Data Integration', body: 'Proprietary connectors to extract and transform z/TPF flat files and SPOOL data into modern analytical formats.' },
      { title: 'Data Governance & Cataloguing', body: 'Unity Catalog, Apache Atlas, and Collibra implementation — lineage, classification, and access control at scale.' },
    ],
    outcomes: [
      { metric: '10x', description: 'Faster analytical query performance post-lakehouse migration' },
      { metric: '70%', description: 'Reduction in data pipeline maintenance overhead' },
      { metric: '99.5%', description: 'Data quality SLA maintained across production pipelines' },
      { metric: '50%', description: 'Cloud data cost reduction via FinOps-optimised architecture' },
    ],
    caseStudies: [
      { client: 'Tier-1 European Airline', industry: 'Aviation', challenge: 'Seven disconnected data silos — PSS, GDS, loyalty, cargo, ops, finance, and ancillary — producing inconsistent revenue reports.', result: 'Unified lakehouse on Databricks consolidated all seven sources. Revenue reporting latency dropped from 48 hours to 15 minutes.' },
      { client: 'US Lending Institution', industry: 'Lending', challenge: 'Loan origination analytics running on overnight batch — credit decisions delayed by 18 hours.', result: 'Real-time Kafka pipeline and Snowflake lakehouse. Credit decisions now execute in under 90 seconds.' },
    ],
    relatedServices: [
      { title: 'AI & Generative AI', slug: 'ai-generative-ai', icon: '🤖' },
      { title: 'Data & Analytics', slug: 'data-analytics', icon: '📊' },
      { title: 'Cloud & Infrastructure', slug: 'cloud-infrastructure', icon: '☁️' },
    ],
  },

  'data-analytics': {
    icon: '📊',
    title: 'Data & Analytics',
    headline: 'Turn Transaction Volume into Competitive Intelligence.',
    subheadline: 'From operational dashboards to predictive models, TSI delivers analytics that decision-makers in aviation and banking can act on in real time.',
    overview: 'Analytics is only valuable when it changes decisions. TSI builds analytics platforms that are embedded into operations — not isolated reporting portals that analysts check once a week. Our practice covers the full spectrum from operational BI to advanced ML-driven forecasting, with domain-specific KPIs that your industry benchmarks against.',
    capabilities: [
      { title: 'Enterprise BI & Dashboarding', body: 'Power BI, Tableau, Looker, and Metabase implementations with role-based access, drill-through, and live operational data.' },
      { title: 'Revenue & Yield Analytics', body: 'Airline revenue management analytics — RASK, CASK, load factor, OD pair performance, and ancillary intelligence.' },
      { title: 'Predictive Modelling', body: 'Demand forecasting, churn prediction, credit scoring, and fraud propensity models built on your data.' },
      { title: 'Self-Service Analytics', body: 'Governed data marts and semantic layers that enable business users to answer their own questions without SQL.' },
      { title: 'Customer & Loyalty Analytics', body: 'Passenger lifetime value, segment migration, loyalty redemption patterns, and NPS driver analysis.' },
      { title: 'Regulatory Reporting', body: 'IFRS 9, BCBS 239, and aviation safety analytics reporting — automated, auditable, and on time.' },
    ],
    outcomes: [
      { metric: '8x', description: 'Faster executive reporting cycle for airline P&L' },
      { metric: '25%', description: 'Revenue uplift from ML-driven ancillary recommendations' },
      { metric: '90%', description: 'Reduction in manual report production hours' },
      { metric: '2x', description: 'Data team productivity with governed self-service platform' },
    ],
    caseStudies: [
      { client: 'Full-Service Carrier', industry: 'Aviation', challenge: 'Revenue team using 12 Excel-based reports — 40 hours per week consumed reconciling figures.', result: 'Power BI revenue command centre with live PSS feeds. Reconciliation eliminated. CFO has real-time P&L.' },
      { client: 'Mid-Market Bank', industry: 'Banking', challenge: 'BCBS 239 compliance risk — data lineage undocumented across 14 core banking tables.', result: 'dbt + Collibra lineage documentation project delivered full BCBS 239 compliance in 16 weeks.' },
    ],
    relatedServices: [
      { title: 'Data Engineering', slug: 'data-engineering', icon: '⚙️' },
      { title: 'AI & Generative AI', slug: 'ai-generative-ai', icon: '🤖' },
      { title: 'Quality Engineering', slug: 'quality-engineering', icon: '✅' },
    ],
  },

  'app-modernization': {
    icon: '🔧',
    title: 'App Dev & Modernization',
    headline: 'Modernize Without Disruption. Innovate Without Risk.',
    subheadline: 'TSI applies the strangler-fig pattern and domain-driven design to modernize mission-critical systems that power billions in daily transactions — without a single hour of unplanned downtime.',
    overview: 'Application modernization in aviation and banking is not a greenfield exercise — it is heart surgery on a patient who cannot go under general anaesthetic. TSI has perfected incremental modernization, wrapping legacy systems with modern APIs, decomposing monoliths into services, and introducing cloud-native capabilities without disrupting the transaction integrity your business depends on.',
    capabilities: [
      { title: 'Strangler-Fig Modernization', body: 'Incremental migration pattern — new functionality built on modern stack alongside the legacy core, phased cutover with zero big-bang risk.' },
      { title: 'Microservices & API Design', body: 'Domain-driven microservice decomposition, RESTful and event-driven APIs, and API gateway implementation on Kong or AWS.' },
      { title: 'Java & .NET Modernisation', body: 'Java 17/21 migration, Spring Boot microservices, .NET 8 upgrade paths, and containerisation with Docker and Kubernetes.' },
      { title: 'React & Next.js Front-ends', body: 'Modern customer-facing and ops-facing web applications built with React, Next.js, and TypeScript — accessible and performant.' },
      { title: 'Legacy Wrap & Extend', body: 'REST/GraphQL API wrappers over COBOL, PL/I, and TPF applications — exposing legacy capabilities to modern consumers without rewriting them.' },
      { title: 'DevSecOps & CI/CD', body: 'GitHub Actions, Jenkins, and Azure DevOps pipelines with automated testing, SAST/DAST scanning, and blue-green deployments.' },
    ],
    outcomes: [
      { metric: '65%', description: 'Faster feature delivery post-microservice decomposition' },
      { metric: '0', description: 'Hours of unplanned downtime across TSI modernization projects' },
      { metric: '40%', description: 'Infrastructure cost reduction via containerisation' },
      { metric: '5x', description: 'Improvement in deployment frequency after CI/CD implementation' },
    ],
    caseStudies: [
      { client: 'National Carrier', industry: 'Aviation', challenge: 'Monolithic check-in application — every release required a 4-hour maintenance window, costing $200K per deployment.', result: 'Strangler-fig decomposition over 18 months. Deployment now runs in 12 minutes with zero downtime. 24 releases per year → 200+.' },
      { client: 'Tier-2 Bank', industry: 'Banking', challenge: 'Core banking COBOL exposed zero external APIs — digital banking app required 14-day change requests to add any new feature.', result: 'API gateway with COBOL wrapping layer. Digital team now deploys independently. Time-to-market from 14 days to 2 days.' },
    ],
    relatedServices: [
      { title: 'Quality Engineering', slug: 'quality-engineering', icon: '✅' },
      { title: 'Cloud & Infrastructure', slug: 'cloud-infrastructure', icon: '☁️' },
      { title: 'TPF Modernization', slug: 'tpf-modernization', icon: '⭐' },
    ],
  },

  'quality-engineering': {
    icon: '✅',
    title: 'Quality Engineering',
    headline: 'Quality is Not a Gate at the End. It is an Engineering Discipline from Day One.',
    subheadline: 'TSI embeds shift-left QA, automated regression, performance engineering, and proprietary TPF test automation into your delivery pipeline — so quality is a property of your system, not an afterthought.',
    overview: 'In aviation and banking, a defect in production is not a bug report — it is a business incident. TSI\'s Quality Engineering practice treats testing as an engineering discipline, not an administrative checkpoint. Our z/RTF test framework is the industry\'s only purpose-built automated testing tool for z/TPF environments, enabling regression coverage that was previously impossible in mainframe-based systems.',
    capabilities: [
      { title: 'Shift-Left Test Strategy', body: 'BDD with Cucumber, contract testing with Pact, and unit test coverage gates — quality enforced at every pull request.' },
      { title: 'z/RTF TPF Test Automation', body: 'TSI\'s proprietary Real-Time Test Framework — the only automated regression solution purpose-built for z/TPF environments.' },
      { title: 'API & Integration Testing', body: 'Postman, RestAssured, and WireMock for API contract and integration test automation across microservices and legacy interfaces.' },
      { title: 'Performance & Load Engineering', body: 'JMeter, Gatling, and k6 for load modelling — airline reservation spikes, banking transaction bursts, and payment gateway stress testing.' },
      { title: 'DAST & Security Testing', body: 'OWASP ZAP, Burp Suite, and Snyk integration — automated security testing in every CI/CD pipeline.' },
      { title: 'Test Data Management', body: 'Synthetic test data generation, PII masking, and golden dataset management for repeatable, compliant test environments.' },
    ],
    outcomes: [
      { metric: '80%', description: 'Reduction in production defects after shift-left adoption' },
      { metric: '10x', description: 'TPF regression coverage increase with z/RTF automation' },
      { metric: '60%', description: 'Faster release cycles with parallel automated test execution' },
      { metric: '99%', description: 'Pipeline security gate pass rate after DAST integration' },
    ],
    caseStudies: [
      { client: 'Major Network Carrier', industry: 'Aviation', challenge: 'z/TPF regression testing requiring 3 weeks of manual testing per release — limiting releases to 4 per year.', result: 'z/RTF automated 85% of regression suite. Testing cycle: 3 weeks → 18 hours. Releases: 4/year → 18/year.' },
      { client: 'Digital Bank', industry: 'Banking', challenge: 'Payment API failing performance targets under 10,000 concurrent users — launch date at risk.', result: 'Gatling load testing identified 3 bottlenecks. Performance tuning delivered 50,000 concurrent user capacity 6 weeks ahead of launch.' },
    ],
    relatedServices: [
      { title: 'App Dev & Modernization', slug: 'app-modernization', icon: '🔧' },
      { title: 'TPF Modernization', slug: 'tpf-modernization', icon: '⭐' },
      { title: 'Cloud & Infrastructure', slug: 'cloud-infrastructure', icon: '☁️' },
    ],
  },

  'cloud-infrastructure': {
    icon: '☁️',
    title: 'Cloud & Infrastructure',
    headline: 'Multi-Cloud Strategy Built for Systems That Cannot Fail.',
    subheadline: 'TSI delivers cloud strategy, migration, platform engineering, and FinOps for aviation and banking enterprises — where "lift and shift" is insufficient and operational continuity is non-negotiable.',
    overview: 'Cloud migration in regulated industries is not a technology project — it is a risk management exercise. TSI brings cloud architects who understand IATA security standards, PCI-DSS, SOC 2, and banking regulatory requirements. We design cloud architectures that pass your security review board, satisfy your auditors, and deliver the performance and cost efficiency the business case demands.',
    capabilities: [
      { title: 'Cloud Strategy & Assessment', body: 'Workload discovery, TCO modelling, landing zone design, and migration roadmap — before a single VM is moved.' },
      { title: 'AWS, Azure & GCP Implementation', body: 'Multi-cloud and hybrid architectures. AWS Amplify, EKS, RDS; Azure AKS, Cosmos DB; GCP GKE, BigQuery.' },
      { title: 'TPF-to-Cloud Integration', body: 'Hybrid architectures that connect z/TPF on-premises to cloud-native microservices via API gateway and event streaming.' },
      { title: 'Platform Engineering & IaC', body: 'Terraform, Pulumi, and AWS CDK for infrastructure-as-code. Internal developer platforms on Backstage.' },
      { title: 'FinOps & Cost Optimisation', body: 'Reserved instance strategy, rightsizing, spot fleet management, and continuous cost governance dashboards.' },
      { title: 'Cloud Security & Compliance', body: 'CIS Benchmark hardening, AWS Security Hub, Azure Defender, CSPM, and PCI-DSS/SOC 2 compliance automation.' },
    ],
    outcomes: [
      { metric: '45%', description: 'Average cloud infrastructure cost reduction via FinOps programme' },
      { metric: '3x', description: 'Faster disaster recovery (RTO/RPO) post cloud migration' },
      { metric: '100%', description: 'PCI-DSS compliance maintained across all cloud workloads' },
      { metric: '30%', description: 'Engineering productivity gain with internal developer platform' },
    ],
    caseStudies: [
      { client: 'European Low-Cost Carrier', industry: 'Aviation', challenge: '$2.1M annual data centre cost with 3-week server provisioning lead time limiting product velocity.', result: 'AWS migration with Terraform IaC. Provisioning: 3 weeks → 4 minutes. Infrastructure costs down 42%.' },
      { client: 'Mortgage Lender', industry: 'Lending', challenge: 'On-premises environment failing SOC 2 audit — 6 manual controls, no automated compliance monitoring.', result: 'Azure landing zone with automated compliance pipeline. SOC 2 Type II achieved in 14 weeks with zero manual controls.' },
    ],
    relatedServices: [
      { title: 'App Dev & Modernization', slug: 'app-modernization', icon: '🔧' },
      { title: 'Data Engineering', slug: 'data-engineering', icon: '⚙️' },
      { title: 'Quality Engineering', slug: 'quality-engineering', icon: '✅' },
    ],
  },

  'tpf-modernization': {
    icon: '⭐',
    title: 'TPF Modernization',
    headline: "The World's Deepest z/TPF Expertise. Full Stop.",
    subheadline: 'TSI is the global authority on IBM z/TPF modernization — with proprietary tooling, 36 years of production experience, and a client list that includes the world\'s busiest reservation systems.',
    overview: 'No other technology firm has built what TSI has built for the z/TPF ecosystem. Our suite of proprietary products — z/TPFGI, ALCS/GI, z/RTF, z/QDC, z/TTFS, and DF Explorer — transforms a traditionally opaque mainframe environment into a modern, observable, and developer-friendly platform. TSI\'s TPF practice is not a legacy support desk. It is an active modernization capability that extends, surrounds, and progressively replaces TPF capabilities at the pace your business can absorb.',
    capabilities: [
      { title: 'z/TPFGI — Graphical Interface', body: 'The industry\'s only graphical development and debugging interface for z/TPF — reducing developer onboarding from months to weeks.' },
      { title: 'z/RTF — Automated Test Framework', body: 'Real-time automated regression testing for z/TPF. Transforms testing from a 3-week manual exercise to an 18-hour automated run.' },
      { title: 'z/QDC — Query & Data Capture', body: 'Non-invasive real-time data capture from z/TPF transactions — feed your analytics platform without touching production code.' },
      { title: 'TPF API Modernization', body: 'REST/JSON API layer over z/TPF — exposing core reservation, pricing, and operations functions to modern consumers.' },
      { title: 'TPF-to-Cloud Hybrid', body: 'Hybrid architectures that preserve your TPF investment while enabling cloud-native innovation alongside it.' },
      { title: 'TPF Staffing & Knowledge Transfer', body: 'Dedicated TPF engineering resources and structured knowledge transfer programmes to build your internal capability.' },
    ],
    outcomes: [
      { metric: '36+', description: 'Years of uninterrupted z/TPF production expertise' },
      { metric: '85%', description: 'TPF regression coverage with z/RTF (from <5% manual)' },
      { metric: '10x', description: 'Developer productivity improvement with z/TPFGI tooling' },
      { metric: '0', description: 'Production outages caused by TSI-managed TPF changes' },
    ],
    caseStudies: [
      { client: 'Global Network Carrier (Top 10)', industry: 'Aviation', challenge: 'TPF system modification risk so high that only 4 changes per year were permitted — innovation paralysed.', result: 'z/RTF + z/TPFGI implementation. Change frequency: 4/year → 48/year. Zero production incidents in 24 months post-deployment.' },
      { client: 'Reservation System Provider', industry: 'Aviation', challenge: 'New TPF developer onboarding taking 18 months — losing institutional knowledge faster than it could be replaced.', result: 'z/TPFGI and structured TSI training programme. Onboarding: 18 months → 4 months. 3 new developers certified in first cohort.' },
    ],
    relatedServices: [
      { title: 'Quality Engineering', slug: 'quality-engineering', icon: '✅' },
      { title: 'App Dev & Modernization', slug: 'app-modernization', icon: '🔧' },
      { title: 'Cloud & Infrastructure', slug: 'cloud-infrastructure', icon: '☁️' },
    ],
  },
}
