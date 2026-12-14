import React from 'react'

import { LinkPanels } from '../_components/LinkPanels'
import { PageHero } from '../_components/PageHero'
import { hrPanels } from '../_components/pageContent'
import { getIntro } from '../_lib/getIntro'
import { getPanels } from '../_lib/getPanels'

// Always read the latest content from Payload, so edits show without waiting for a rebuild
export const dynamic = 'force-dynamic'

export const metadata = { title: 'HR | SITA Intranet' }

export default async function HRPage() {
  const [panelsFromAdmin, intro] = await Promise.all([getPanels('hr'), getIntro('hr')])
  const panels = panelsFromAdmin ?? hrPanels

  return (
    <>
      <PageHero title="HR" intro={intro} />
      <div className="page page--panels container">
        <LinkPanels panels={panels} />
      </div>
    </>
  )
}
