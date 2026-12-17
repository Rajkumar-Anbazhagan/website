'use client'

import { useState, useEffect, useRef } from 'react'
import ScrollReveal from '@/components/ui/ScrollReveal'

const COOKIE_CATEGORIES = [
  {
    id: 'necessary',
    name: 'Strictly Necessary',
    required: true,
    description: 'Essential for the website to function. These cookies enable core features such as session management, security, and form submissions. They cannot be disabled.',
    examples: ['Session identifier', 'CSRF protection token', 'Rate-limit tracking'],
  },
  {
    id: 'analytics',
    name: 'Analytics',
    required: false,
    description: 'Help us understand how visitors interact with the Site — which pages are most visited, where users come from, and how they navigate. Data is aggregated and anonymised. No cross-site tracking.',
    examples: ['Page view counts', 'Session duration', 'Referrer source'],
  },
  {
    id: 'preferences',
    name: 'Preferences',
    required: false,
    description: 'Remember choices you make on the Site — such as your cookie consent decision — so you are not asked again on return visits.',
    examples: ['Cookie consent state', 'UI display preferences'],
  },
]

export default function CookiesPage(): JSX.Element {
  const [analytics, setAnalytics] = useState(false)
  const [preferences, setPreferences] = useState(true)
  const [saved, setSaved] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => { if (timerRef.current != null) clearTimeout(timerRef.current) }, [])

  function handleSave(): void {
    if (timerRef.current != null) clearTimeout(timerRef.current)
    setSaved(true)
    timerRef.current = setTimeout(() => setSaved(false), 3000)
  }

  return (
    <section className="py-16 bg-white">
      <div className="container-site max-w-3xl">
        <ScrollReveal>
          <div className="section-label">Legal</div>
          <h1 className="text-[38px] font-extrabold text-navy leading-[1.1] tracking-[-0.025em] mb-3">
            Cookie Preferences
          </h1>
          <div className="gold-bar" />
          <p className="text-[14.5px] text-muted mb-8">
            Last updated: June 2026
          </p>

          <p className="text-[16px] text-slate leading-[1.85] mb-10">
            We use cookies to make the TSI website work reliably and to help us understand how
            visitors use it — so we can keep improving. You control which optional cookies we set.
            Strictly necessary cookies cannot be disabled as they are required for the Site to operate.
          </p>
        </ScrollReveal>

        <div className="space-y-4 mb-10">
          {COOKIE_CATEGORIES.map((cat, i) => {
            const isEnabled = cat.required
              ? true
              : cat.id === 'analytics'
              ? analytics
              : preferences

            const toggle = cat.required
              ? undefined
              : cat.id === 'analytics'
              ? () => setAnalytics((v) => !v)
              : () => setPreferences((v) => !v)

            return (
              <ScrollReveal key={cat.id} delay={i * 0.07}>
                <div className="card-base rounded-xl p-6">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="text-[16px] font-bold text-navy">{cat.name}</h3>
                        {cat.required && (
                          <span className="text-[11.5px] font-bold tracking-wider uppercase text-slate bg-light border border-border rounded px-2 py-0.5">
                            Always on
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      role="switch"
                      aria-checked={isEnabled}
                      aria-label={`Toggle ${cat.name} cookies`}
                      disabled={cat.required}
                      onClick={toggle}
                      className={`relative flex-shrink-0 w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                        isEnabled ? 'bg-navy' : 'bg-border'
                      } ${cat.required ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                          isEnabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  <p className="text-[14.5px] text-muted leading-[1.7] mb-3">{cat.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {cat.examples.map((ex) => (
                      <span key={ex} className="text-[12px] text-slate bg-light border border-border rounded px-2 py-0.5">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>

        <ScrollReveal>
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={handleSave}
              className="btn-primary"
            >
              {saved ? '✓ Preferences Saved' : 'Save Preferences'}
            </button>
            <a href="/privacy" className="text-[14.5px] text-muted hover:text-navy transition-colors underline">
              Read our Privacy Policy
            </a>
          </div>

          <div className="mt-10 pt-8 border-t border-border">
            <h2 className="text-[18px] font-bold text-navy mb-3">What Is a Cookie?</h2>
            <p className="text-[15px] text-slate leading-[1.85] mb-5">
              A cookie is a small text file stored on your device by your browser. It allows a website
              to remember information about your visit — such as your session state or preferences —
              so you don&apos;t have to re-enter information every time you return.
            </p>
            <h2 className="text-[18px] font-bold text-navy mb-3">How to Manage Cookies in Your Browser</h2>
            <p className="text-[15px] text-slate leading-[1.85]">
              You can also control cookies through your browser settings. Most browsers allow you to
              view, block, and delete cookies. Note that blocking all cookies may impair website
              functionality. Consult your browser&apos;s help documentation for instructions specific
              to your browser and operating system.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
