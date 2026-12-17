const SANITY_PROJECT_ID = process.env['NEXT_PUBLIC_SANITY_PROJECT_ID'] ?? ''

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' https://cdn.sanity.io;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com data:;
  img-src 'self' data: blob: https://cdn.sanity.io https://*.sanity.io;
  media-src 'self' https://cdn.sanity.io;
  connect-src 'self' https://${SANITY_PROJECT_ID}.api.sanity.io https://${SANITY_PROJECT_ID}.apicdn.sanity.io wss://${SANITY_PROJECT_ID}.api.sanity.io;
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self';
  upgrade-insecure-requests;
`

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\s{2,}/g, ' ').trim(),
  },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },

  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
    ]
  },

  // typedRoutes intentionally disabled: this site builds many <Link href>
  // values dynamically from CMS slugs and data arrays (services, industries,
  // products, insights), which typedRoutes' static literal-only typing rejects.
}

export default nextConfig
