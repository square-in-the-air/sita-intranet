import { getPayload } from 'payload'

import config from '@/payload.config'
import { companyObjective } from '../_components/home/placeholderData'

const defaultLabel = 'Company vision'

// The Company vision box at the foot of the homepage. Edited in Payload (Home page → Welcome and
// vision); blank fields, or fields not yet in the database, use the defaults.
export async function getCompanyVision(): Promise<{ label: string; text: string }> {
  try {
    const payload = await getPayload({ config: await config })
    const page = await payload.findGlobal({ slug: 'home-page', depth: 0, select: { companyVision: true } })
    return {
      label: page.companyVision?.label?.trim() || defaultLabel,
      text: page.companyVision?.text?.trim() || companyObjective,
    }
  } catch {
    return { label: defaultLabel, text: companyObjective }
  }
}
