import { getPayload } from 'payload'

import config from '@/payload.config'
import { pageIntros } from '../_components/pageIntros'

// The intro line under a page title. Edited in Payload; the wording in pageIntros.ts is
// used when it's blank, or if the field hasn't reached the database yet.
export async function getIntro(slug: 'home-page' | 'hr' | 'finance' | 'resources'): Promise<string> {
  const fallback = slug === 'home-page' ? pageIntros.home : slug === 'resources' ? pageIntros.company : pageIntros[slug]
  try {
    const payload = await getPayload({ config: await config })
    const page = await payload.findGlobal({ slug, depth: 0, select: { intro: true } })
    return page.intro?.trim() || fallback
  } catch {
    return fallback
  }
}
