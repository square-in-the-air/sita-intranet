import { getPayload } from 'payload'

import config from '@/payload.config'

// The big heading at the top of the homepage. Edited in Payload (Home page → Intro section);
// blank, or not yet in the database, shows "Welcome".
export async function getWelcomeTitle(): Promise<string> {
  try {
    const payload = await getPayload({ config: await config })
    const page = await payload.findGlobal({ slug: 'home-page', depth: 0, select: { welcomeTitle: true } })
    return page.welcomeTitle?.trim() || 'Welcome'
  } catch {
    return 'Welcome'
  }
}
