import { upsert, log } from './client.mjs'

export async function seedSiteSettings() {
  log('  → Seeding siteSettings…')

  await upsert({
    _id: 'siteSettings',
    _type: 'siteSettings',
    title: 'TSI — TPF Software',
    tagline: 'Where Legacy Meets the Intelligence of Tomorrow.',
    description: 'TSI (TPF Software India) delivers AI, Data Engineering, App Modernization, Salesforce, ServiceNow, and proprietary z/TPF services to Fortune 500 airlines and banks. 36+ years. 99.99% uptime.',
    email: 'info@tpfsoftware.com',
    phone: '+353 1 XXX XXXX',
    address: 'TSI — TPF Software, Dublin, Ireland',
    socialLinks: {
      linkedin: 'https://www.linkedin.com/company/tpf-software',
      twitter: 'https://x.com/tpfsoftware',
      youtube: 'https://youtube.com/@tpfsoftware',
      instagram: 'https://instagram.com/tpfsoftware',
    },
  })

  log('  ✓ siteSettings seeded')
}
