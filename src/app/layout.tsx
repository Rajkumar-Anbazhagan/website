import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollProgressBar from '@/components/ui/ScrollProgressBar'
import DemiAssistant from '@/components/demi/DemiAssistant'

export const metadata: Metadata = {
  metadataBase: new URL(process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://tpfsoftware.com'),
  title: {
    default: 'TSI | TPF Software — Mission-Critical Technology for Aviation & Finance',
    template: '%s | TSI — TPF Software',
  },
  description:
    'TSI (TPF Software India) delivers AI, Data Engineering, App Modernization, Salesforce, ServiceNow, and proprietary z/TPF services to Fortune 500 airlines and banks. 36+ years. 99.99% uptime.',
  keywords: [
    'TPF Software', 'TSI', 'z/TPF modernization', 'aviation technology', 'banking technology',
    'AI services', 'data engineering', 'Salesforce FSC', 'ServiceNow', 'cloud migration',
    'IBM mainframe', 'app modernization', 'quality engineering',
  ],
  authors: [{ name: 'TPF Software Inc.' }],
  creator: 'TSI — TPF Software India',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://tpfsoftware.com',
    siteName: 'TSI — TPF Software',
    title: 'TSI | Mission-Critical Technology for Aviation & Finance',
    description: 'AI, Data, Modernization, and z/TPF expertise for the world\'s leading airlines and banks.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'TSI — TPF Software' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TSI | TPF Software',
    description: 'Mission-critical technology for Aviation, Banking, and Hospitality enterprises.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  verification: {
    google: process.env['GOOGLE_SITE_VERIFICATION'] ?? '',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}): JSX.Element {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen flex flex-col antialiased overflow-x-hidden">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1 pt-16">
          {children}
        </main>
        <Footer />
        <DemiAssistant />
      </body>
    </html>
  )
}
