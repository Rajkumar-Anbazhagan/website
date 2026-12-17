import { createClient, type SanityClient, type ClientConfig } from '@sanity/client'

const projectId = process.env['NEXT_PUBLIC_SANITY_PROJECT_ID']
const dataset = process.env['NEXT_PUBLIC_SANITY_DATASET'] ?? 'production'
const apiVersion = process.env['NEXT_PUBLIC_SANITY_API_VERSION'] ?? '2024-01-01'
const readToken = process.env['SANITY_API_READ_TOKEN']

if (projectId == null || projectId === '') {
  throw new Error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID environment variable')
}

// With exactOptionalPropertyTypes, an optional field must be omitted entirely
// rather than explicitly set to undefined - so the token is spread in conditionally.
const tokenConfig: Pick<ClientConfig, 'token'> = readToken != null && readToken !== '' ? { token: readToken } : {}

export const sanityClient: SanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // CDN for public reads; set false for draft/preview
})

/** Write-capable client - only for server-side mutations */
export const sanityWriteClient: SanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  ...tokenConfig,
})

/** Preview client - fetches drafts for studio preview */
export const sanityPreviewClient: SanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: 'previewDrafts',
  ...tokenConfig,
})
