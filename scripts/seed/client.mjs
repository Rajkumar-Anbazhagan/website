import { createClient } from '@sanity/client'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

// Load .env.local if present
const __dir = dirname(fileURLToPath(import.meta.url))
const envPath = join(__dir, '../../.env.local')
try {
  const env = readFileSync(envPath, 'utf8')
  env.split('\n').forEach(line => {
    const [key, ...vals] = line.split('=')
    if (key && vals.length) process.env[key.trim()] = vals.join('=').trim()
  })
} catch { /* .env.local not found — rely on shell env */ }

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset   = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const token     = process.env.SANITY_API_WRITE_TOKEN      // needs write permission

if (!projectId) {
  console.error('❌  NEXT_PUBLIC_SANITY_PROJECT_ID is not set.')
  console.error('    Copy .env.example → .env.local and fill in your Sanity project ID.')
  process.exit(1)
}
if (!token) {
  console.error('❌  SANITY_API_WRITE_TOKEN is not set.')
  console.error('    Create a write token at https://sanity.io/manage and add it to .env.local')
  process.exit(1)
}

export const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
})

export async function upsert(doc) {
  return client.createOrReplace(doc)
}

export function log(msg) {
  process.stdout.write(msg + '\n')
}
