import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ServicePageTemplate from '@/components/services/ServicePageTemplate'
import { SERVICE_DATA } from '@/lib/serviceData'

interface Props {
  params: { slug: string }
}

export function generateStaticParams(): Array<{ slug: string }> {
  return Object.keys(SERVICE_DATA).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const data = SERVICE_DATA[params.slug]
  if (data == null) return {}

  return {
    title: `${data.title} Services`,
    description: data.subheadline,
    openGraph: {
      title: `${data.title} | TSI — TPF Software`,
      description: data.subheadline,
    },
  }
}

export default function ServicePage({ params }: Props): JSX.Element {
  const data = SERVICE_DATA[params.slug]
  if (data == null) notFound()

  return <ServicePageTemplate data={data} slug={params.slug} />
}
