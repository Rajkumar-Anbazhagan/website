import Link from 'next/link'
import Image from 'next/image'
import { Linkedin, Youtube, Twitter, Instagram, Facebook } from 'lucide-react'

const SERVICES = [
  { label: 'AI & Generative AI', href: '/services/ai-generative-ai' },
  { label: 'Data Engineering', href: '/services/data-engineering' },
  { label: 'Data & Analytics', href: '/services/data-analytics' },
  { label: 'App Dev & Modernization', href: '/services/app-modernization' },
  { label: 'Quality Engineering', href: '/services/quality-engineering' },
  { label: 'Cloud & Infrastructure', href: '/services/cloud-infrastructure' },
  { label: 'TPF Modernization', href: '/services/tpf-modernization' },
]

const PRODUCTS = [
  { label: 'z/TPFGI', href: '/products/tpfgi' },
  { label: 'ALCS/GI', href: '/products/alcs-gi' },
  { label: 'z/RTF', href: '/products/zrtf' },
  { label: 'z/QDC', href: '/products/zqdc' },
  { label: 'z/TTFS', href: '/products/zttfs' },
  { label: 'DF Explorer', href: '/products/df-explorer' },
]

const COMPANY = [
  { label: 'About TSI', href: '/about' },
  { label: 'Leadership', href: '/about#leadership' },
  { label: 'Newsroom', href: '/newsroom' },
  { label: 'Insights', href: '/insights' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]

const INDUSTRIES = [
  { label: 'Aviation & Travel', href: '/industries/aviation' },
  { label: 'Banking & Finance', href: '/industries/banking' },
  { label: 'Travel & Hospitality', href: '/industries/travel-hospitality' },
]

export default function Footer(): JSX.Element {
  return (
    <footer className="bg-white border-t border-border">
      <div className="container-site pt-14 pb-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10 pb-12">

          {/* Brand column */}
          <div>
            <Link href="https://tpfsoftware.com/" className="inline-flex mb-4">
              <Image
                src="/tsi-logo.png"
                alt="TSI — TPF Software"
                width={152}
                height={46}
                className="h-[46px] w-auto object-contain"
              />
            </Link>

            <p className="text-[14.5px] text-muted leading-relaxed mb-4 max-w-xs">
              36+ years of mission-critical technology delivery for the world&apos;s leading airlines,
              banks, and financial institutions.
            </p>

            <div className="flex flex-wrap gap-2 mb-5 items-center">
              <div className="bg-white border border-border rounded px-2 py-1 flex items-center justify-center h-8">
                <Image src="/iso-logo.png" alt="ISO 27001:2022" width={64} height={24} className="max-h-6 w-auto object-contain" />
              </div>
              <div className="bg-white border border-border rounded px-2 py-1 flex items-center justify-center h-8">
                <Image src="/iata-logo.png" alt="IATA Maturity" width={64} height={24} className="max-h-6 w-auto object-contain" />
              </div>
              <span className="text-[11.5px] font-bold tracking-wider text-slate uppercase bg-light border border-border rounded px-2.5 py-1">
                CSI Company
              </span>
            </div>

            {/* Social icons */}
            <div className="flex gap-2">
              {[
                { Icon: Linkedin, href: 'https://linkedin.com/company/tpf-software', label: 'LinkedIn' },
                { Icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
                { Icon: Twitter, href: 'https://x.com', label: 'X' },
                { Icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
                { Icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center border border-border rounded-md text-muted
                             hover:border-navy hover:text-navy transition-colors duration-150"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[13.5px] font-extrabold tracking-[1.5px] text-navy uppercase mb-3">Services</h4>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-[14.5px] text-slate hover:text-navy transition-colors duration-100">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-[13.5px] font-extrabold tracking-[1.5px] text-navy uppercase mb-3">Industries</h4>
            <ul className="space-y-2">
              {INDUSTRIES.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="text-[14.5px] text-slate hover:text-navy transition-colors duration-100">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-[13.5px] font-extrabold tracking-[1.5px] text-navy uppercase mb-3">Products</h4>
            <ul className="space-y-2">
              {PRODUCTS.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="text-[14.5px] text-slate hover:text-navy transition-colors duration-100">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[13.5px] font-extrabold tracking-[1.5px] text-navy uppercase mb-3">Company</h4>
            <ul className="space-y-2 mb-8">
              {COMPANY.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-[14.5px] text-slate hover:text-navy transition-colors duration-100">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="bg-light border border-border rounded-lg p-4">
              <div className="text-[12.5px] font-bold text-navy mb-1">Get in touch</div>
              <a href="mailto:info@tpfsoftware.com" className="text-[13.5px] text-gold hover:text-gold/80 transition-colors block">
                info@tpfsoftware.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13.5px] text-muted">
          <span>© {new Date().getFullYear()} TPF Software Inc. (TSI). All rights reserved.</span>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-navy transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-navy transition-colors">Terms of Use</Link>
            <Link href="/cookies" className="hover:text-navy transition-colors">Cookie Preferences</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
