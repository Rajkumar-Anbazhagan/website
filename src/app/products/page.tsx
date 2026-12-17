import type { Metadata } from 'next'
import Link from 'next/link'
import { PRODUCT_DATA } from '@/lib/productData'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CtaStrip from '@/components/home/CtaStrip'
import { ArrowRight, Shield, Zap, Eye } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Products',
  description: "TSI's proprietary tooling suite for IBM z/TPF and ALCS — z/TPFGI, ALCS/GI, z/RTF, z/QDC, z/TTFS, and DF Explorer.",
}

const VALUE_PROPS = [
  {
    Icon: Shield,
    title: 'Built for Mission-Critical',
    body: 'Every TSI product is engineered for zero-impact deployment in live z/TPF production environments.',
  },
  {
    Icon: Zap,
    title: 'Productivity Multipliers',
    body: 'Our tooling suite consistently delivers 5–10x developer productivity improvements measured in client deployments.',
  },
  {
    Icon: Eye,
    title: 'Observability by Design',
    body: 'TSI products bring modern observability and auditability to a platform that was historically opaque.',
  },
]

export default function ProductsPage(): JSX.Element {
  const products = Object.values(PRODUCT_DATA)

  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-12 pb-16 border-b border-border">
        <div className="container-site">
          <ScrollReveal>
            <div className="section-label">TSI Products</div>
            <h1 className="section-title mb-3">
              Proprietary Tooling Nobody Else Has Built.
            </h1>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.8] max-w-2xl">
              TSI&apos;s product suite transforms the IBM z/TPF and ALCS ecosystem — from opaque, terminal-only
              environments to modern, observable, and developer-friendly platforms. Built by engineers who have
              worked inside these systems for 36 years.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Value props */}
      <section className="py-12 bg-light border-b border-border">
        <div className="container-site">
          <div className="grid sm:grid-cols-3 gap-5">
            {VALUE_PROPS.map((vp, i) => (
              <ScrollReveal key={vp.title} delay={i * 0.08}>
                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 min-w-[36px] bg-navy rounded-lg flex items-center justify-center">
                    <vp.Icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-bold text-navy mb-1">{vp.title}</h3>
                    <p className="text-[14.5px] text-muted leading-[1.6]">{vp.body}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-16 bg-white">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">The Suite</div>
            <h2 className="section-title">Six Products. One Ecosystem.</h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product, i) => (
              <ScrollReveal key={product.slug} delay={i * 0.06}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group card-base rounded-xl overflow-hidden flex flex-col h-full"
                >
                  <div className="h-[5px] bg-navy group-hover:bg-gold transition-colors duration-300" />
                  <div className="p-7 flex flex-col flex-1">
                    <div className="text-[32px] mb-4">{product.icon}</div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <h2 className="text-[17px] font-black text-navy tracking-tight">{product.name}</h2>
                    </div>
                    <div className="text-[12.5px] font-semibold text-gold uppercase tracking-wider mb-3">
                      {product.tagline}
                    </div>
                    <p className="text-[14.5px] text-muted leading-[1.65] flex-1">{product.subheadline}</p>
                    <div className="flex items-center gap-1.5 text-[13.5px] font-bold text-navy mt-5 border-t border-border pt-4">
                      Product Details
                      <ArrowRight size={12} className="text-gold group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Suite visual — how products interconnect */}
      <section className="py-16 bg-light border-y border-border">
        <div className="container-site">
          <ScrollReveal className="mb-10 text-center">
            <div className="section-label text-center">The Ecosystem</div>
            <h2 className="section-title text-center">Products That Work Together</h2>
            <p className="text-[15px] text-muted max-w-xl mx-auto mt-3">
              Each product solves a distinct problem in the z/TPF development lifecycle — and they are designed
              to integrate, giving teams a complete modern toolchain inside the mainframe.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 max-w-2xl mx-auto">
            {[
              { layer: 'Develop', products: ['z/TPFGI', 'ALCS/GI'], color: 'bg-navy' },
              { layer: 'Test', products: ['z/RTF'], color: 'bg-navy' },
              { layer: 'Observe', products: ['z/TTFS', 'z/QDC'], color: 'bg-navy' },
              { layer: 'Manage Data', products: ['DF Explorer'], color: 'bg-navy' },
            ].map((layer, i) => (
              <ScrollReveal key={layer.layer} delay={i * 0.08}>
                <div className="bg-white border border-border rounded-xl p-5 text-center">
                  <div className="text-[11.5px] font-bold tracking-[1.5px] text-muted uppercase mb-3">{layer.layer}</div>
                  {layer.products.map((p) => (
                    <div key={p} className="bg-navy text-gold text-[12.5px] font-bold rounded-md px-3 py-1.5 mb-1.5 last:mb-0">
                      {p}
                    </div>
                  ))}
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
