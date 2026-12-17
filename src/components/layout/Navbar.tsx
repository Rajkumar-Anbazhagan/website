'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface NavChild {
  label: string
  href: string
  description?: string
}

interface NavGroup {
  label: string
  href: string
  children?: NavChild[]
}

const NAV_ITEMS: NavGroup[] = [
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'AI & Generative AI', href: '/services/ai-generative-ai', description: 'Agentic workflows and LLM integration' },
      { label: 'Data Engineering', href: '/services/data-engineering', description: 'Lakehouse on Databricks & Snowflake' },
      { label: 'Data & Analytics', href: '/services/data-analytics', description: 'Operational BI to predictive analytics' },
      { label: 'App Dev & Modernization', href: '/services/app-modernization', description: 'Strangler-fig for mission-critical systems' },
      { label: 'Quality Engineering', href: '/services/quality-engineering', description: 'Shift-left QA and TPF test automation' },
      { label: 'Cloud & Infrastructure', href: '/services/cloud-infrastructure', description: 'Multi-cloud strategy and migration' },
      { label: 'TPF Modernization', href: '/services/tpf-modernization', description: "The world's deepest z/TPF tooling" },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    children: [
      { label: 'Aviation & Travel', href: '/industries/aviation', description: 'Reservations, ops, and airline AI' },
      { label: 'Banking & Financial Services', href: '/industries/banking', description: 'High-volume transaction platforms' },
      { label: 'Travel & Hospitality', href: '/industries/travel-hospitality', description: 'Hotels, OTAs, and travel tech platforms' },
    ],
  },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'z/TPFGI', href: '/products/tpfgi', description: 'Graphical interface for z/TPF' },
      { label: 'ALCS/GI', href: '/products/alcs-gi', description: 'ALCS graphical interface' },
      { label: 'z/RTF', href: '/products/zrtf', description: 'Real-time test framework' },
      { label: 'z/QDC', href: '/products/zqdc', description: 'Query & Data Capture tool' },
      { label: 'z/TTFS', href: '/products/zttfs', description: 'TPF Trace & Flow System' },
      { label: 'DF Explorer', href: '/products/df-explorer', description: 'Distributed Files explorer' },
    ],
  },
  {
    label: 'Company',
    href: '/company',
    children: [
      { label: 'About TSI', href: '/about', description: '36 years, 6 global locations' },
      { label: 'Leadership', href: '/about#leadership', description: 'Meet the executive team' },
      { label: 'Newsroom', href: '/newsroom', description: 'Press releases and announcements' },
      { label: 'Careers', href: '/careers', description: 'Join a mission-critical team' },
    ],
  },
  { label: 'Insights', href: '/insights' },
]

export default function Navbar(): JSX.Element {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent): void => {
      if (dropdownRef.current != null && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-200',
        scrolled ? 'shadow-[0_1px_12px_rgba(10,31,68,0.08)]' : 'border-b border-border'
      )}
      ref={dropdownRef}
    >
      <nav className="container-site flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="https://tpfsoftware.com/" className="flex items-center flex-shrink-0">
          <Image
            src="/tsi-logo.png"
            alt="TSI — TPF Software"
            width={152}
            height={46}
            priority
            className="h-[46px] w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-0">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="relative">
              {item.children != null ? (
                <button
                  className={cn(
                    'flex items-center gap-1 text-[15px] font-medium px-4 h-16 border-b-[2.5px] transition-colors duration-150',
                    activeDropdown === item.label
                      ? 'text-navy border-gold'
                      : 'text-slate border-transparent hover:text-navy hover:border-gold/50'
                  )}
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                  aria-expanded={activeDropdown === item.label}
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown
                    size={13}
                    className={cn('transition-transform duration-150', activeDropdown === item.label && 'rotate-180')}
                  />
                </button>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center text-[15px] font-medium px-4 h-16 border-b-[2.5px] transition-colors duration-150',
                    pathname === item.href
                      ? 'text-navy border-gold'
                      : 'text-slate border-transparent hover:text-navy hover:border-gold/50'
                  )}
                >
                  {item.label}
                </Link>
              )}

              {/* Dropdown */}
              <AnimatePresence>
                {item.children != null && activeDropdown === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-0 bg-white border border-border rounded-xl shadow-[0_8px_32px_rgba(10,31,68,0.12)] min-w-[280px] p-2 z-50"
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-light transition-colors duration-100 group"
                      >
                        <span className="text-[14.5px] font-semibold text-navy group-hover:text-navy">{child.label}</span>
                        {child.description != null && (
                          <span className="text-[13px] text-muted mt-0.5">{child.description}</span>
                        )}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/contact" className="btn-primary text-[14.5px] py-2.5 px-5">
            Talk to an Expert
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden p-2 text-slate"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-border"
          >
            <div className="bg-white px-4 pb-6 pt-2">
              {NAV_ITEMS.map((item) => (
                <div key={item.label}>
                  <div className="py-3 border-b border-border last:border-0">
                    <div className="text-[14.5px] font-semibold text-navy mb-2">{item.label}</div>
                    {item.children != null && item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block text-[14.5px] text-slate py-1.5 pl-3"
                      >
                        {child.label}
                      </Link>
                    ))}
                    {item.children == null && (
                      <Link href={item.href} className="block text-[14.5px] text-slate py-1.5 pl-3">
                        {item.label}
                      </Link>
                    )}
                  </div>
                </div>
              ))}
              <Link href="/contact" className="btn-primary w-full justify-center mt-4">
                Talk to an Expert
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
