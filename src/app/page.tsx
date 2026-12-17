import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import TrustBar from '@/components/home/TrustBar'
import TsiDifference from '@/components/home/TsiDifference'
import ServicesGrid from '@/components/home/ServicesGrid'
import Industries from '@/components/home/Industries'
import CaseStudies from '@/components/home/CaseStudies'
import InsightsPreview from '@/components/home/InsightsPreview'
import CtaStrip from '@/components/home/CtaStrip'

export const metadata: Metadata = {
  title: 'TSI | TPF Software — Mission-Critical Technology for Aviation & Finance',
  description:
    'TSI accelerates Aviation, Banking, and Hospitality enterprises with AI, Data Engineering, App Modernization, and world-class z/TPF expertise. 36+ years. 10B+ transactions.',
}

export default function HomePage(): JSX.Element {
  return (
    <>
      <Hero />
      <TrustBar />
      <TsiDifference />
      <ServicesGrid />
      <Industries />
      <CaseStudies />
      <InsightsPreview />
      <CtaStrip />
    </>
  )
}
