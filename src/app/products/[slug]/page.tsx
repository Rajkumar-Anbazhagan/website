import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { PRODUCT_DATA } from '@/lib/productData'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CtaStrip from '@/components/home/CtaStrip'
import { CheckCircle, ArrowRight, Download } from 'lucide-react'

interface Props { params: { slug: string } }

export function generateStaticParams(): Array<{ slug: string }> {
  return Object.keys(PRODUCT_DATA).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const p = PRODUCT_DATA[params.slug]
  if (p == null) return {}
  return {
    title: `${p.name} — ${p.tagline}`,
    description: p.subheadline,
    openGraph: { title: `${p.name} | TSI Products`, description: p.subheadline },
  }
}

export default function ProductPage({ params }: Props): JSX.Element {
  const product = PRODUCT_DATA[params.slug]
  if (product == null) notFound()

  const relatedProducts = product.relatedProducts
    .map((s) => PRODUCT_DATA[s])
    .filter((p): p is NonNullable<typeof p> => p != null)

  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-12 pb-16 border-b border-border">
        <div className="container-site">
          <ScrollReveal>
            <Link href="/products" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-muted hover:text-navy mb-6 transition-colors">
              ← All Products
            </Link>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="text-[42px] mb-4">{product.icon}</div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-[40px] font-black text-navy tracking-[-0.04em] leading-none">{product.name}</h1>
                  <span className="text-[12px] font-bold bg-navy text-gold px-2.5 py-1 rounded uppercase tracking-wider">
                    TSI Product
                  </span>
                </div>
                <div className="text-[14.5px] font-semibold text-gold uppercase tracking-wider mb-4">{product.tagline}</div>
                <div className="gold-bar" />
                <p className="text-[16px] text-muted leading-[1.8] mb-7 max-w-lg">{product.subheadline}</p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary">Request a Demo →</Link>
                  <button className="btn-secondary flex items-center gap-2">
                    <Download size={14} />
                    Product Datasheet
                  </button>
                </div>
              </div>

              {/* Tech specs card */}
              <div className="bg-light border border-border rounded-2xl p-7">
                <div className="text-[12.5px] font-bold tracking-[1.5px] text-muted uppercase mb-4">Technical Specifications</div>
                <div className="space-y-3">
                  {product.techSpecs.map((spec) => (
                    <div key={spec.label} className="flex justify-between gap-4 text-[14.5px] pb-3 border-b border-border last:border-0 last:pb-0">
                      <span className="text-muted flex-shrink-0">{spec.label}</span>
                      <span className="text-navy font-semibold text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-white">
        <div className="container-site max-w-3xl">
          <ScrollReveal>
            <div className="section-label">Overview</div>
            <h2 className="section-title mb-4">The Problem We Solve</h2>
            <div className="gold-bar" />
            <p className="text-[16px] text-muted leading-[1.85]">{product.overview}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-light border-y border-border">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">Capabilities</div>
            <h2 className="section-title">What {product.name} Does</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {product.features.map((feat, i) => (
              <ScrollReveal key={feat.title} delay={i * 0.06}>
                <div className="bg-white border border-border rounded-xl p-6 h-full hover:border-navy/30 hover:shadow-card transition-all duration-200">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle size={15} className="text-gold flex-shrink-0" />
                    <h3 className="text-[15px] font-bold text-navy">{feat.title}</h3>
                  </div>
                  <p className="text-[14.5px] text-muted leading-[1.65]">{feat.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-16 bg-white">
        <div className="container-site">
          <ScrollReveal className="mb-10">
            <div className="section-label">Applied Use</div>
            <h2 className="section-title">How Clients Use {product.name}</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-5">
            {product.useCases.map((uc, i) => (
              <ScrollReveal key={uc.title} delay={i * 0.08}>
                <div className="bg-navy rounded-xl p-7">
                  <div className="w-8 h-8 bg-gold/20 rounded-md flex items-center justify-center mb-4 text-gold font-black text-[15px]">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="text-[15px] font-bold text-gold mb-2">{uc.title}</h3>
                  <p className="text-[14.5px] text-white/70 leading-[1.65]">{uc.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-light border-y border-border">
          <div className="container-site">
            <ScrollReveal className="mb-8">
              <div className="section-label">The Suite</div>
              <h2 className="section-title">Works Best With</h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-3 gap-4">
              {relatedProducts.map((rp, i) => (
                <ScrollReveal key={rp.slug} delay={i * 0.08}>
                  <Link href={`/products/${rp.slug}`} className="group card-base rounded-xl p-5 flex items-center gap-4">
                    <span className="text-[26px]">{rp.icon}</span>
                    <div className="flex-1">
                      <div className="text-[16px] font-black text-navy group-hover:text-navy/80">{rp.name}</div>
                      <div className="text-[12.5px] text-muted">{rp.tagline}</div>
                    </div>
                    <ArrowRight size={13} className="text-gold group-hover:translate-x-1 transition-transform" />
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
