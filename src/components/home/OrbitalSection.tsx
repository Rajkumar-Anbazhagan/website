import dynamic from 'next/dynamic'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Link from 'next/link'

const OrbitalAnimation = dynamic(() => import('./OrbitalAnimation'), { ssr: false })

const CAPABILITIES = [
  { label: 'AI & Generative AI',  color: '#F4821F' },
  { label: 'Data Engineering',    color: '#1B75BC' },
  { label: 'Cloud Infrastructure',color: '#FBB040' },
  { label: 'App Modernization',   color: '#F4821F' },
  { label: 'Quality Engineering', color: '#1B75BC' },
  { label: 'z/TPF Systems',       color: '#FBB040' },
  { label: 'Data & Analytics',    color: '#F4821F' },
]

export default function OrbitalSection(): JSX.Element {
  return (
    <section className="bg-[#06101e] overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-[560px]">

        {/* Left — text panel */}
        <div className="flex items-center px-8 sm:px-12 lg:px-16 py-16 lg:py-20">
          <ScrollReveal>
            <div className="text-[12.5px] font-bold tracking-[2px] text-gold uppercase mb-5">
              Enterprise Technology Core
            </div>
            <h2 className="text-[36px] lg:text-[46px] font-extrabold text-white leading-[1.1] tracking-tight mb-6">
              Seven Practice Areas.<br />
              <span className="text-gold">One Connected Platform.</span>
            </h2>
            <p className="text-[15px] text-white/55 leading-[1.8] mb-8 max-w-[400px]">
              TSI's capabilities orbit a single mission — moving your enterprise forward without the risk of standing still.
            </p>

            {/* Capability pills — 2 per row */}
            <div className="grid grid-cols-2 gap-2 mb-10 max-w-[400px]">
              {CAPABILITIES.map(c => (
                <span
                  key={c.label}
                  className="text-[12.5px] font-semibold px-3 py-2 rounded-lg border text-center"
                  style={{ color: c.color, borderColor: c.color + '44', background: c.color + '10' }}
                >
                  {c.label}
                </span>
              ))}
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-white border border-white/20 hover:border-gold hover:text-gold rounded-lg px-6 py-3 transition-colors duration-200"
            >
              Explore All Services →
            </Link>
          </ScrollReveal>
        </div>

        {/* Right — full-height animation canvas */}
        <div className="relative min-h-[400px] lg:min-h-0">
          <OrbitalAnimation />
        </div>

      </div>
    </section>
  )
}
