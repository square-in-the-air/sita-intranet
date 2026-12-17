import { getPayload } from 'payload'

import config from '@/payload.config'

export type Notice = {
  id: string
  title: string
  text: string
  href: string | null
  variant: 'orange' | 'mint' | 'cream' | undefined
}

// The "Of note" notices on the homepage. Edited in Payload (Home page → Notices).
// Returns null when there are none, so the whole section is hidden.
export async function getOfNote(): Promise<{ sectionTitle: string; notices: Notice[] } | null> {
  try {
    const payload = await getPayload({ config: await config })
    const page = await payload.findGlobal({ slug: 'of-note', depth: 0 })
    const notices = (page.notices ?? []).map((n) => ({
      id: n.id ?? `${n.title}`,
      title: n.title,
      text: n.text,
      href: n.link?.trim() || null,
      variant: n.colour === 'orange' || n.colour === 'mint' || n.colour === 'cream' ? n.colour : undefined,
    }))
    if (notices.length === 0) return null
    return { sectionTitle: page.sectionTitle?.trim() || 'Of note', notices }
  } catch {
    return null
  }
}
