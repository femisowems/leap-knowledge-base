import { createClient } from 'next-sanity'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

// Guard: if env vars are missing (e.g. Vercel without env config), return a no-op client
if (!projectId) {
  console.warn(
    '[Sanity] NEXT_PUBLIC_SANITY_PROJECT_ID is not set. ' +
    'Add it to your Vercel environment variables or .env.local.'
  )
}

export const client = createClient({
  projectId: projectId || 'replace-me',
  dataset,
  apiVersion: '2024-04-12',
  useCdn: process.env.NODE_ENV === 'production',
})
