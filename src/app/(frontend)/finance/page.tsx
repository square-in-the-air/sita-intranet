import React from 'react'

import { LinkPanels } from '../_components/LinkPanels'
import { PageHero } from '../_components/PageHero'
import { getIntro } from '../_lib/getIntro'
import { getPanels } from '../_lib/getPanels'

// Always read the latest content from Payload, so edits show without waiting for a rebuild
export const dynamic = 'force-dynamic'

export const metadata = { title: 'Finance | SITA Intranet' }

export default async function FinancePage() {
  const [panelsFromAdmin, intro] = await Promise.all([getPanels('finance'), getIntro('finance')])
  const panels = panelsFromAdmin ?? []

  return (
    <>
      <PageHero title="Finance" intro={intro} />
      <div className="page page--panels container">
        <LinkPanels panels={panels} />
      </div>
    </>
  )
}
