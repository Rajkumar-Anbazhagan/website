'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Zap } from 'lucide-react'
import DemiHeroBox from '@/components/demi/DemiHeroBox'

const TRUST_SIGNALS = [
  { icon: ShieldCheck, text: 'ISO 27001:2022 Certified' },
  { icon: Zap,         text: 'IATA IT Provider' },
]

export default function Hero(): JSX.Element {
  return (
    <section className="relative overflow-hidden min-h-[92vh] flex flex-col lg:flex-row pt-20 lg:pt-0 bg-[#060e1f]">

      {/* ── Left half: text ── */}
      <div className="relative flex-1 flex items-center px-8 sm:px-12 lg:pl-14 xl:pl-20 lg:pr-[250px] xl:pr-[270px] py-16 lg:py-24 z-10">

        {/* Subtle gold glow */}
        <div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(200,169,81,0.08) 0%, transparent 70%)' }}
        />

        <div className="relative max-w-[560px]">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="inline-flex items-center gap-2.5 border border-gold/30 bg-gold/10 rounded-full px-4 py-1.5 mb-7 lg:whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse inline-block" />
            <span className="text-[12.5px] font-bold tracking-[1.4px] text-gold/90 uppercase">
              A Constellation Software Company · Since 1988
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-display-hero lg:text-[clamp(2.4rem,3.7vw,3.4rem)] font-extrabold text-white leading-[1.04] tracking-[-0.04em] mb-6 text-balance"
          >
            Where Legacy Power{' '}
            <span className="gradient-gold-text">Meets AI&#8209;Native</span>{' '}
            Intelligence.
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="text-[17px] lg:text-[16px] text-white/65 leading-[1.75] mb-9"
          >
            TSI transforms Aviation, Banking, and Hospitality enterprises — modernizing mission-critical cores,
            engineering intelligent data platforms, and deploying agentic AI at enterprise scale.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.38 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <Link href="/services" className="btn-primary-gold text-[15px] px-8 py-4 font-bold">
              Explore Our Platform <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-ghost text-[15px] px-8 py-4">
              Talk to an Expert
            </Link>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center gap-5"
          >
            {TRUST_SIGNALS.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-white/50">
                <Icon size={13} className="text-gold/70" />
                <span className="text-[13px] font-medium">{text}</span>
              </div>
            ))}
            <div className="hidden sm:block w-px h-4 bg-white/15" />
            <span className="text-[13px] text-white/40 font-medium">CSI Company</span>
          </motion.div>

        </div>
      </div>

      {/* ── Demi: a bar on the seam between text and video; once a visitor asks, a panel docked to the right edge
          (resizable, minimize / maximize / close). It positions itself within this section. ── */}
      <DemiHeroBox />

      {/* ── Right half: video ── */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative lg:w-1/2 min-h-[320px] lg:min-h-0 overflow-hidden"
        style={{ perspective: '1200px' }}
      >
        {/* 7D depth wrapper — slight 3-axis tilt + scale */}
        <motion.div
          className="absolute inset-0"
          initial={{ rotateY: 6, rotateX: 2, scale: 1.08 }}
          animate={{ rotateY: 0, rotateX: 0, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: 'preserve-3d', transformOrigin: 'left center' }}
        >
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src="/tsi-landing-page-video.mp4"
            autoPlay
            loop
            muted
            playsInline
            style={{
              filter: 'brightness(1.25) contrast(1.18) saturate(1.55) hue-rotate(-5deg)',
            }}
          />
        </motion.div>

        {/* Cinematic color-grade overlay — warm orange-gold tint on highlights */}
        <div
          className="absolute inset-0 pointer-events-none mix-blend-screen"
          style={{ background: 'radial-gradient(ellipse at 70% 40%, rgba(244,130,31,0.12) 0%, transparent 65%)' }}
        />
        {/* Deep blue shadow on edges for depth */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ boxShadow: 'inset 0 0 80px rgba(6,14,31,0.4), inset 60px 0 80px rgba(6,14,31,0.35)' }}
        />
      </motion.div>

    </section>
  )
}
