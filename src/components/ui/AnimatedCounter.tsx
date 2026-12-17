'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface AnimatedCounterProps {
  value: string       // e.g. "36", "10", "99"
  suffix?: string     // e.g. "+", "B+", ".99%"
  duration?: number   // ms
  className?: string
  suffixClassName?: string
}

export default function AnimatedCounter({
  value,
  suffix = '',
  duration = 1800,
  className = '',
  suffixClassName = '',
}: AnimatedCounterProps): JSX.Element {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState('0')
  const numericValue = parseFloat(value)
  const isDecimal = value.includes('.')

  useEffect(() => {
    if (!inView) return
    if (isNaN(numericValue)) {
      setDisplay(value)
      return
    }

    const startTime = performance.now()
    const startVal = 0

    const tick = (now: number): void => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = startVal + (numericValue - startVal) * eased

      setDisplay(isDecimal ? current.toFixed(2) : Math.floor(current).toString())

      if (progress < 1) {
        requestAnimationFrame(tick)
      } else {
        setDisplay(value)
      }
    }

    const raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, numericValue, duration, value, isDecimal])

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix !== '' && <span className={suffixClassName}>{suffix}</span>}
    </span>
  )
}
