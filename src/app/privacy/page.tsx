import type { Metadata } from 'next'
import ScrollReveal from '@/components/ui/ScrollReveal'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'TSI — TPF Software India privacy policy. How we collect, use, and protect your personal data.',
}

const SECTIONS = [
  {
    title: '1. Who We Are',
    body: `TPF Software India Private Limited ("TSI", "we", "our", or "us") is a technology services company incorporated in India and a subsidiary of TPF Software Inc. (Ireland). We operate six global delivery locations serving Fortune 500 clients in aviation, banking, and financial services. Our registered address is available on request at info@tpfsoftware.com.`,
  },
  {
    title: '2. What Data We Collect',
    body: `We collect information you provide directly — such as your name, business email, company name, job title, and the content of messages you send via our contact form or email. We also collect technical data automatically: IP address, browser type, pages visited, and session duration through first-party analytics. We do not use third-party behavioural tracking or sell data to advertisers.`,
  },
  {
    title: '3. How We Use Your Data',
    body: `We use your data to respond to enquiries and sales conversations, deliver contracted services, send relevant thought leadership and product updates (where you have opted in), improve our website and product offerings, and meet legal and regulatory obligations. We do not use your data for automated decision-making or profiling.`,
  },
  {
    title: '4. Legal Basis for Processing (GDPR)',
    body: `For contacts located in the European Economic Area, our processing relies on: legitimate interests (responding to business enquiries, improving our services), contract performance (when you engage TSI), consent (marketing communications), and legal obligation (tax, audit, and regulatory compliance). You may withdraw consent for marketing at any time by unsubscribing or emailing info@tpfsoftware.com.`,
  },
  {
    title: '5. Data Sharing',
    body: `We share data only with: (a) TSI group companies and Constellation Software affiliates where operationally necessary; (b) technology sub-processors (hosting, email delivery, CRM) under data processing agreements; and (c) legal or regulatory authorities where required by applicable law. We do not sell personal data. Sub-processors are contractually bound to process data only on our documented instructions.`,
  },
  {
    title: '6. International Transfers',
    body: `TSI operates globally. Your data may be processed in India, Ireland, the United States, the UAE, or New Zealand — countries where our offices and sub-processors are located. Transfers to countries without an adequacy decision are governed by Standard Contractual Clauses (SCCs) approved by the European Commission, or equivalent safeguards under applicable local law.`,
  },
  {
    title: '7. Data Retention',
    body: `We retain contact and enquiry data for up to 3 years from last interaction. Client engagement data is retained for the duration of the contract plus 7 years for legal and audit purposes. Website analytics data is retained for 26 months. You may request deletion at any time, subject to legal retention obligations.`,
  },
  {
    title: '8. Your Rights',
    body: `Depending on your jurisdiction, you have the right to access, correct, or delete your personal data; restrict or object to processing; receive a portable copy of data you have provided; and lodge a complaint with your local data protection authority. To exercise any right, email info@tpfsoftware.com with "Privacy Request" in the subject line. We respond within 30 days.`,
  },
  {
    title: '9. Security',
    body: `TSI is ISO 27001:2022 certified. We apply technical and organisational controls including TLS encryption in transit, AES-256 at rest, role-based access control, annual penetration testing, and mandatory security training for all staff. In the event of a breach affecting your data, we will notify you and relevant authorities within legally required timeframes.`,
  },
  {
    title: '10. Cookies',
    body: `We use strictly necessary cookies for session management and optional analytics cookies to understand site usage. You can manage your cookie preferences at any time via our Cookie Preferences page. See our Cookie Policy for full details.`,
  },
  {
    title: '11. Changes to This Policy',
    body: `We may update this Privacy Policy to reflect changes in our practices or applicable law. Material changes will be notified via email to subscribers or a prominent notice on this page. The effective date at the top of this document indicates the version in force.`,
  },
  {
    title: '12. Contact',
    body: `For privacy enquiries, data subject requests, or to reach our Data Protection Officer, email info@tpfsoftware.com or write to: Data Protection Officer, TPF Software India Private Limited, Bangalore, India.`,
  },
]

export default function PrivacyPage(): JSX.Element {
  return (
    <section className="py-16 bg-white">
      <div className="container-site max-w-3xl">
        <ScrollReveal>
          <div className="section-label">Legal</div>
          <h1 className="text-[38px] font-extrabold text-navy leading-[1.1] tracking-[-0.025em] mb-3">
            Privacy Policy
          </h1>
          <div className="gold-bar" />
          <p className="text-[14.5px] text-muted mb-10">
            Effective date: 1 January 2026 · Last reviewed: June 2026
          </p>

          <p className="text-[16px] text-slate leading-[1.85] mb-10">
            TSI is committed to handling your personal data with transparency, integrity, and respect.
            This policy explains what data we collect, why we collect it, and how we protect and
            process it — in plain language.
          </p>
        </ScrollReveal>

        <div className="space-y-10">
          {SECTIONS.map((section, i) => (
            <ScrollReveal key={section.title} delay={i * 0.03}>
              <div className="border-t border-border pt-8">
                <h2 className="text-[18px] font-bold text-navy mb-3">{section.title}</h2>
                <p className="text-[15px] text-slate leading-[1.85]">{section.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
