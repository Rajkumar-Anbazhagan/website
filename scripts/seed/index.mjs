#!/usr/bin/env node
/**
 * TSI Website — Sanity Content Seeding Orchestrator
 *
 * Upserts all content documents to Sanity in sequence.
 * Safe to run multiple times — createOrReplace is idempotent.
 *
 * Usage:
 *   node scripts/seed/index.mjs
 *   # or, with npm script:
 *   npm run seed
 *
 * Prerequisites:
 *   - NEXT_PUBLIC_SANITY_PROJECT_ID set in .env.local
 *   - SANITY_API_WRITE_TOKEN set in .env.local (write permission token)
 *     Create at: https://sanity.io/manage → your project → API → Tokens
 */

import { seedSiteSettings } from './siteSettings.mjs'
import { seedHomepage }     from './homepage.mjs'
import { seedServices }     from './services.mjs'
import { seedIndustries }   from './industries.mjs'
import { seedInsights }     from './insights.mjs'

const t0 = Date.now()
const elapsed = () => `${((Date.now() - t0) / 1000).toFixed(1)}s`

console.log('\n╔══════════════════════════════════════════════════════════════╗')
console.log('║           TSI Website — Sanity Content Seed                  ║')
console.log('╚══════════════════════════════════════════════════════════════╝\n')

const steps = [
  { label: 'Site Settings (singleton)',   fn: seedSiteSettings },
  { label: 'Homepage (singleton)',        fn: seedHomepage     },
  { label: 'Services (9 documents)',      fn: seedServices     },
  { label: 'Industries (3 documents)',    fn: seedIndustries   },
  { label: 'Insights (6 documents)',      fn: seedInsights     },
]

let passed = 0
let failed = 0

for (const step of steps) {
  console.log(`\n▶  ${step.label}`)
  const t1 = Date.now()
  try {
    await step.fn()
    const ms = Date.now() - t1
    console.log(`   ✓ Done in ${(ms / 1000).toFixed(1)}s`)
    passed++
  } catch (err) {
    console.error(`   ✗ FAILED: ${err.message}`)
    if (err.response?.body) {
      console.error(`     Sanity error:`, JSON.stringify(err.response.body, null, 2))
    }
    failed++
  }
}

console.log('\n══════════════════════════════════════════════════════════════')
console.log(`  Seeding complete in ${elapsed()}`)
console.log(`  ✓ ${passed} step(s) succeeded  ✗ ${failed} step(s) failed`)
console.log('══════════════════════════════════════════════════════════════\n')

if (failed > 0) {
  console.error('Some steps failed. Check errors above and re-run.\n')
  process.exit(1)
}

console.log('Next steps:')
console.log('  1. Open Sanity Studio at http://localhost:3000/studio')
console.log('  2. Verify all documents appear under each content type')
console.log('  3. Add real images via Studio → Content → [type] → Thumbnail/Cover')
console.log('  4. Run npm run dev and check each page renders correctly\n')
