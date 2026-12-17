export interface ProductPageData {
  slug: string
  icon: string
  name: string
  tagline: string
  headline: string
  subheadline: string
  overview: string
  features: Array<{ title: string; body: string }>
  useCases: Array<{ title: string; body: string }>
  techSpecs: Array<{ label: string; value: string }>
  relatedProducts: string[]  // slugs
}

export const PRODUCT_DATA: Record<string, ProductPageData> = {
  tpfgi: {
    slug: 'tpfgi',
    icon: '🖥️',
    name: 'z/TPFGI',
    tagline: 'Graphical Interface for IBM z/TPF',
    headline: 'The Industry\'s Only Graphical Development Environment for z/TPF.',
    subheadline: 'z/TPFGI transforms the traditionally opaque z/TPF environment into a modern, visual, and developer-friendly platform — reducing onboarding time from 18 months to 4.',
    overview: 'IBM z/TPF has powered the world\'s busiest airline reservation systems for decades. But its development environment remained locked in a terminal-only paradigm that made every change slow, risky, and dependent on institutional knowledge. z/TPFGI changes this. Our graphical interface provides visual debugging, code navigation, data inspection, and program flow analysis — the same capabilities modern developers take for granted in Java or .NET, now available inside z/TPF.',
    features: [
      { title: 'Visual Debugger', body: 'Step through z/TPF programs graphically — set breakpoints, inspect registers, and trace execution paths without terminal commands.' },
      { title: 'Source Code Navigator', body: 'Cross-reference programs, ECBs, and data areas with point-and-click navigation. Eliminate the hours spent grepping through flat files.' },
      { title: 'Data Area Inspector', body: 'Real-time inspection of z/TPF data areas and ECBs with hex/character display, field-level annotation, and change tracking.' },
      { title: 'Program Flow Analyser', body: 'Visual call graph and program flow diagram — understand complex TPF application architecture in minutes, not days.' },
      { title: 'Eclipse & VS Code Integration', body: 'z/TPFGI integrates with Eclipse and VS Code — developers use familiar IDE tooling against z/TPF source code.' },
      { title: 'Multi-User Environment', body: 'Concurrent development sessions with conflict detection — multiple developers working on z/TPF simultaneously without step-on incidents.' },
    ],
    useCases: [
      { title: 'Onboarding New TPF Developers', body: 'Reduce the 18-month TPF learning curve to 4 months. New developers are productive in their first sprint.' },
      { title: 'Debugging Live Incidents', body: 'Trace a production defect through z/TPF program flow in minutes — not the hours a terminal-only investigation requires.' },
      { title: 'Code Modernization Preparation', body: 'Understand existing program structure and dependencies before beginning modernization — eliminating surprise impact analysis.' },
    ],
    techSpecs: [
      { label: 'Supported z/TPF Versions', value: 'z/TPF V1R1 and later' },
      { label: 'IDE Integration', value: 'Eclipse 4.x, VS Code 1.80+' },
      { label: 'Host Connectivity', value: 'SFTP, z/OS Connect, HCI' },
      { label: 'OS Support', value: 'Windows 10/11, macOS 12+, Linux (RHEL 8+)' },
      { label: 'Deployment', value: 'On-premises, VDI, remote workstation' },
      { label: 'Licence Model', value: 'Per-seat annual subscription' },
    ],
    relatedProducts: ['zrtf', 'zqdc', 'zttfs'],
  },

  'alcs-gi': {
    slug: 'alcs-gi',
    name: 'ALCS/GI',
    icon: '⚡',
    tagline: 'Graphical Interface for IBM ALCS',
    headline: 'Bring ALCS Development Into the Modern Era.',
    subheadline: 'ALCS/GI delivers the same graphical development experience TSI pioneered for z/TPF — now purpose-built for IBM ALCS (Airline Control System) environments.',
    overview: 'IBM ALCS underpins departure control systems and airport operations at some of the world\'s largest airlines. Like z/TPF, it has historically required deep institutional knowledge and terminal-only tooling. ALCS/GI provides a graphical layer that accelerates development, simplifies debugging, and reduces the risk of every change made to this mission-critical platform.',
    features: [
      { title: 'ALCS Program Debugger', body: 'Step-through debugging with breakpoints, variable inspection, and execution tracing — purpose-built for ALCS application structure.' },
      { title: 'DCS Data Inspector', body: 'Real-time inspection of ALCS departure control system data structures with field-level labelling and history tracking.' },
      { title: 'Message Flow Visualiser', body: 'Visual representation of ALCS message flows between host, workstation, and external interfaces.' },
      { title: 'Change Impact Analysis', body: 'Automatically identify downstream programs affected by a proposed change — before a line of code is modified.' },
      { title: 'Session Management', body: 'Multi-session concurrent development with change conflict detection and developer workspace isolation.' },
      { title: 'Audit Trail', body: 'Full audit log of debugging sessions, data inspections, and program changes — compliant with IATA change management requirements.' },
    ],
    useCases: [
      { title: 'Departure Control System Changes', body: 'Navigate and modify DCS application code with confidence — visual tooling eliminates the guesswork from ALCS change management.' },
      { title: 'Airport Operations Integration', body: 'Trace message flows between ALCS and external ground handling, boarding, and baggage systems.' },
      { title: 'Knowledge Retention', body: 'Capture institutional ALCS knowledge visually — reducing dependency on individual experts who may leave the organisation.' },
    ],
    techSpecs: [
      { label: 'Supported ALCS Versions', value: 'ALCS V2R1 and later' },
      { label: 'IDE Integration', value: 'Eclipse 4.x' },
      { label: 'Host Connectivity', value: 'SFTP, HCI' },
      { label: 'OS Support', value: 'Windows 10/11, Linux (RHEL 8+)' },
      { label: 'Deployment', value: 'On-premises, VDI' },
      { label: 'Licence Model', value: 'Per-seat annual subscription' },
    ],
    relatedProducts: ['tpfgi', 'zrtf', 'df-explorer'],
  },

  zrtf: {
    slug: 'zrtf',
    name: 'z/RTF',
    icon: '✅',
    tagline: 'Real-Time Test Framework for z/TPF',
    headline: 'Automated Regression Testing for z/TPF — Finally.',
    subheadline: 'z/RTF is the only purpose-built automated test framework for IBM z/TPF — transforming a 3-week manual regression cycle into an 18-hour automated run, enabling airlines to release 10x more frequently.',
    overview: 'Before z/RTF, z/TPF testing meant weeks of manual regression — engineers executing test scripts terminal by terminal, recording results on spreadsheets, and hoping no one had missed a scenario. The consequence was infrequent releases, high defect escape rates, and a culture of change aversion in systems that needed to evolve. z/RTF changes the economics of z/TPF change management. By automating regression at the protocol level, it enables the same development velocity that cloud-native teams take for granted — inside the mainframe.',
    features: [
      { title: 'Protocol-Level Test Execution', body: 'z/RTF executes tests at the z/TPF message protocol level — no UI dependency, no screen-scraping, real transaction replay.' },
      { title: 'Test Case Management', body: 'Hierarchical test suite organisation, tagging, and dependency management — scale from hundreds to thousands of test cases without loss of control.' },
      { title: 'Parallel Execution Engine', body: 'Distribute test execution across multiple z/TPF partitions simultaneously — compress 3-week regression to 18 hours.' },
      { title: 'CI/CD Integration', body: 'Webhooks and REST API for Jenkins, GitHub Actions, and Azure DevOps — trigger z/RTF regression from any CI pipeline.' },
      { title: 'Assertion & Diff Engine', body: 'Field-level response comparison with configurable tolerance — detect data regressions that screen-based testing cannot catch.' },
      { title: 'HTML Test Reports', body: 'Timestamped HTML reports with pass/fail, execution time, and response diffs — shareable with any stakeholder.' },
    ],
    useCases: [
      { title: 'Pre-Release Regression', body: 'Automate full regression before every z/TPF release — from every 3 months to every 2 weeks.' },
      { title: 'Post-Migration Validation', body: 'Validate z/TPF modernization or data migration against a production baseline — field by field, message by message.' },
      { title: 'Performance Regression', body: 'Detect response time regressions in z/TPF transaction processing before they reach production.' },
    ],
    techSpecs: [
      { label: 'Supported z/TPF Versions', value: 'z/TPF V1R1 and later' },
      { label: 'CI Integration', value: 'Jenkins, GitHub Actions, Azure DevOps, GitLab CI' },
      { label: 'Test Protocol Support', value: 'MATIP, SNA, REST (via API gateway)' },
      { label: 'Execution Model', value: 'Sequential and parallel partition distribution' },
      { label: 'Reporting Format', value: 'HTML, JUnit XML, JSON' },
      { label: 'Licence Model', value: 'Annual subscription, per-environment' },
    ],
    relatedProducts: ['tpfgi', 'zqdc', 'zttfs'],
  },

  zqdc: {
    slug: 'zqdc',
    name: 'z/QDC',
    icon: '🔍',
    tagline: 'Query & Data Capture for z/TPF',
    headline: 'Non-Invasive Real-Time Data Extraction from z/TPF Transactions.',
    subheadline: 'z/QDC captures z/TPF transaction data in real time — feeding analytics platforms, compliance systems, and data lakehouses without modifying a single line of production TPF code.',
    overview: 'One of the most persistent obstacles to z/TPF modernization is data accessibility. Transaction data generated by z/TPF is rich, real-time, and business-critical — but it lives inside the mainframe, inaccessible to modern analytics platforms without intrusive code changes. z/QDC solves this by intercepting z/TPF transaction data at the operating system level, transforming it, and streaming it to downstream consumers — without touching production application code, and without impacting transaction throughput.',
    features: [
      { title: 'Zero-Touch Data Capture', body: 'Capture z/TPF transaction data without modifying application source code — no risk to production integrity.' },
      { title: 'Real-Time Stream Output', body: 'Publish captured data to Kafka, AWS Kinesis, Azure Event Hubs, or flat file — in real time, at transaction speed.' },
      { title: 'Schema Transformation', body: 'Transform z/TPF flat data structures into structured JSON or Avro — ready for Databricks, Snowflake, or BigQuery ingestion.' },
      { title: 'Selective Capture Rules', body: 'Filter capture by transaction type, data area, field value, or program name — capture exactly what you need, nothing more.' },
      { title: 'Throughput Protection', body: 'Asynchronous capture architecture with configurable buffer — z/QDC adds zero latency to live transaction processing.' },
      { title: 'Compliance Data Capture', body: 'Capture and archive specific transaction fields for audit and regulatory requirements — with tamper-evident logging.' },
    ],
    useCases: [
      { title: 'Lakehouse Data Ingestion', body: 'Feed Databricks or Snowflake with real-time z/TPF booking, pricing, and availability data — without a batch extract.' },
      { title: 'Real-Time Analytics', body: 'Power live revenue dashboards, seat availability analytics, and operational KPIs from z/TPF data in motion.' },
      { title: 'Audit & Compliance Archival', body: 'Archive z/TPF transaction records in a structured, queryable format for regulatory audit and dispute resolution.' },
    ],
    techSpecs: [
      { label: 'Supported z/TPF Versions', value: 'z/TPF V1R1 and later' },
      { label: 'Output Targets', value: 'Apache Kafka, AWS Kinesis, Azure Event Hubs, SFTP, S3' },
      { label: 'Output Formats', value: 'JSON, Avro, CSV, Flat file' },
      { label: 'Latency Impact', value: '<1ms additional transaction latency' },
      { label: 'Throughput', value: 'Validated to 50,000 TPS capture rate' },
      { label: 'Licence Model', value: 'Annual subscription, per-environment' },
    ],
    relatedProducts: ['tpfgi', 'zrtf', 'zttfs'],
  },

  zttfs: {
    slug: 'zttfs',
    name: 'z/TTFS',
    icon: '📡',
    tagline: 'TPF Trace & Flow System',
    headline: 'End-to-End Transaction Tracing for z/TPF.',
    subheadline: 'z/TTFS provides distributed tracing across z/TPF application flows — giving operations teams the observability they need to diagnose latency, identify bottlenecks, and resolve incidents in minutes, not hours.',
    overview: 'In a z/TPF environment, a single transaction may traverse dozens of programs, access multiple data areas, and invoke external interfaces — all within milliseconds. When something goes wrong, identifying where in that chain the failure or latency originated has historically required deep expertise and hours of log analysis. z/TTFS brings modern distributed tracing to z/TPF — capturing span-level timing and program-level telemetry across the entire transaction lifecycle, and presenting it in a format that operations engineers can interpret immediately.',
    features: [
      { title: 'Distributed Transaction Tracing', body: 'Capture full program execution traces across z/TPF transactions — from entry point to response, including all called programs and data accesses.' },
      { title: 'Latency Breakdown Analysis', body: 'Millisecond-precision timing at program, data area, and external call level — pinpoint exactly where transaction time is consumed.' },
      { title: 'Threshold-Based Alert Capture', body: 'Automatically capture full traces for transactions exceeding configurable latency or error thresholds — without capturing everything.' },
      { title: 'OpenTelemetry Export', body: 'Export trace data in OpenTelemetry format to Jaeger, Zipkin, Datadog, or Dynatrace — integrate z/TPF into your enterprise observability stack.' },
      { title: 'Historical Trace Archive', body: 'Queryable trace archive for post-incident analysis — replay transaction timelines for any historical event.' },
      { title: 'Comparative Analysis', body: 'Compare transaction trace profiles before and after code changes — validate that performance has not regressed.' },
    ],
    useCases: [
      { title: 'Production Incident Resolution', body: 'Reduce P1 mean-time-to-identify from hours to minutes — full transaction trace available for every incident.' },
      { title: 'Pre-Release Performance Validation', body: 'Validate that new z/TPF code has not introduced latency regressions before promoting to production.' },
      { title: 'Enterprise Observability Integration', body: 'Bring z/TPF into your Datadog, Dynatrace, or Jaeger observability platform alongside cloud-native services.' },
    ],
    techSpecs: [
      { label: 'Supported z/TPF Versions', value: 'z/TPF V1R1 and later' },
      { label: 'Trace Export Formats', value: 'OpenTelemetry, Jaeger, Zipkin, JSON' },
      { label: 'Integration Targets', value: 'Datadog, Dynatrace, New Relic, Elastic APM' },
      { label: 'Storage Backend', value: 'On-premises archive, S3, Azure Blob' },
      { label: 'Capture Overhead', value: '<0.5ms per traced transaction' },
      { label: 'Licence Model', value: 'Annual subscription, per-environment' },
    ],
    relatedProducts: ['tpfgi', 'zrtf', 'zqdc'],
  },

  'df-explorer': {
    slug: 'df-explorer',
    name: 'DF Explorer',
    icon: '🗂️',
    tagline: 'Distributed Files Explorer for z/TPF',
    headline: 'Navigate and Manage z/TPF Distributed Files Visually.',
    subheadline: 'DF Explorer provides a graphical, searchable interface for z/TPF Distributed Files — replacing the terminal-based DF management tools that have made data administration painful and error-prone for decades.',
    overview: 'z/TPF Distributed Files (DFs) hold some of the most business-critical data in aviation — fare tables, availability data, booking records, and loyalty information. Managing them has traditionally required deep knowledge of TPF data administration commands executed in a terminal. DF Explorer changes this with a graphical, searchable, and auditable interface that makes DF management accessible to a broader team while enforcing the controls required in a production environment.',
    features: [
      { title: 'Graphical DF Browser', body: 'Browse z/TPF Distributed File pools, segments, and records with a point-and-click graphical interface — no command syntax required.' },
      { title: 'Search & Filter Engine', body: 'Search DF contents by key, field value, or record type across the entire distributed file system — in seconds rather than minutes of terminal queries.' },
      { title: 'Record Editor', body: 'View and edit individual DF records with field-level labelling, type validation, and change confirmation — reduce data administration errors.' },
      { title: 'Bulk Operations', body: 'Perform bulk load, extract, and delete operations on DF record sets with preview, confirmation, and rollback capability.' },
      { title: 'Change Audit Log', body: 'Full audit trail of every DF modification — who changed what, when, and from which workstation. Required for IATA and airline ops compliance.' },
      { title: 'Export to Standard Formats', body: 'Export DF record sets to CSV, JSON, or XML for analysis in external tools or migration to modern data platforms.' },
    ],
    useCases: [
      { title: 'Fare Table Administration', body: 'Manage and validate fare table DFs without requiring specialist TPF command knowledge — reduce training burden on ops teams.' },
      { title: 'Data Migration Preparation', body: 'Extract and validate DF content prior to z/TPF-to-cloud data migration — ensure data quality before the move.' },
      { title: 'Production Data Investigation', body: 'Investigate booking or availability data discrepancies directly in DF records — without raising a developer investigation ticket.' },
    ],
    techSpecs: [
      { label: 'Supported z/TPF Versions', value: 'z/TPF V1R1 and later' },
      { label: 'Export Formats', value: 'CSV, JSON, XML, Flat file' },
      { label: 'Access Control', value: 'RACF-integrated role-based access' },
      { label: 'OS Support', value: 'Windows 10/11, macOS 12+' },
      { label: 'Deployment', value: 'On-premises, VDI' },
      { label: 'Licence Model', value: 'Per-seat annual subscription' },
    ],
    relatedProducts: ['tpfgi', 'alcs-gi', 'zqdc'],
  },
}
