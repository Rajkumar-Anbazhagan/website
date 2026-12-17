import type { Metadata } from 'next'
import ScrollReveal from '@/components/ui/ScrollReveal'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms of use for the TSI — TPF Software India website.',
}

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing or using the TSI website at tpfsoftware.com (the "Site"), you agree to be bound by these Terms of Use. If you do not agree, please do not use the Site. These terms apply to all visitors, including prospective clients, partners, media, and job applicants.`,
  },
  {
    title: '2. Intellectual Property',
    body: `All content on this Site — including text, graphics, logos, product names, data sheets, and software code — is owned by TPF Software Inc. or its licensors and protected by international copyright, trademark, and intellectual property law. You may not reproduce, distribute, or create derivative works without prior written consent from TSI.`,
  },
  {
    title: '3. Permitted Use',
    body: `You may access the Site for lawful informational purposes. Permitted uses include reading articles and thought leadership, evaluating TSI services, submitting contact enquiries, and applying for open positions. Automated scraping, bulk data extraction, and any use that places unreasonable load on our infrastructure are prohibited.`,
  },
  {
    title: '4. Accuracy of Information',
    body: `TSI makes reasonable efforts to ensure the accuracy of content published on this Site. However, the technology landscape evolves rapidly. Product specifications, capability descriptions, and market positioning statements reflect the date of publication and may not reflect current product releases. For the most current product information, contact your TSI account manager or email info@tpfsoftware.com.`,
  },
  {
    title: '5. No Professional Advice',
    body: `Content on this Site — including articles, case studies, and whitepapers — is provided for informational purposes only. It does not constitute legal, financial, technical, or professional advice. Engage TSI directly for advice tailored to your specific business situation.`,
  },
  {
    title: '6. Third-Party Links',
    body: `The Site may contain links to third-party websites, including Constellation Software, IATA, Salesforce, and other technology partners. TSI does not control and is not responsible for the content, privacy practices, or terms of those sites. Links are provided for convenience and do not imply endorsement.`,
  },
  {
    title: '7. Disclaimer of Warranties',
    body: `The Site is provided "as is" and "as available" without warranties of any kind, express or implied. TSI does not warrant that the Site will be uninterrupted, error-free, or free of viruses. To the fullest extent permitted by applicable law, we disclaim all warranties including merchantability and fitness for a particular purpose.`,
  },
  {
    title: '8. Limitation of Liability',
    body: `To the maximum extent permitted by applicable law, TSI shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of this Site, even if TSI has been advised of the possibility of such damages. Our aggregate liability for any claim arising from use of the Site shall not exceed EUR 100.`,
  },
  {
    title: '9. Governing Law',
    body: `These Terms are governed by the laws of Ireland. Any disputes arising from use of this Site are subject to the exclusive jurisdiction of the courts of Dublin, Ireland, unless applicable consumer protection law in your jurisdiction requires otherwise.`,
  },
  {
    title: '10. Changes to Terms',
    body: `TSI reserves the right to update these Terms at any time. Continued use of the Site after changes are posted constitutes acceptance. We recommend checking this page periodically. Material changes will be flagged with an updated effective date.`,
  },
  {
    title: '11. Contact',
    body: `Questions about these Terms? Email info@tpfsoftware.com with "Terms of Use" in the subject line, or write to: Legal, TPF Software Inc., Dublin, Ireland.`,
  },
]

export default function TermsPage(): JSX.Element {
  return (
    <section className="py-16 bg-white">
      <div className="container-site max-w-3xl">
        <ScrollReveal>
          <div className="section-label">Legal</div>
          <h1 className="text-[38px] font-extrabold text-navy leading-[1.1] tracking-[-0.025em] mb-3">
            Terms of Use
          </h1>
          <div className="gold-bar" />
          <p className="text-[14.5px] text-muted mb-10">
            Effective date: 1 January 2026 · Last reviewed: June 2026
          </p>

          <p className="text-[16px] text-slate leading-[1.85] mb-10">
            These Terms of Use govern your access to and use of the TSI website. Please read them
            carefully. They are written to be clear, not to obscure your rights or ours.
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
