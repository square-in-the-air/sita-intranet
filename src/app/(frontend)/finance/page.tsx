import React from 'react'

import { LinkPanels } from '../_components/LinkPanels'
import { PageHero } from '../_components/PageHero'
import { getIntro } from '../_lib/getIntro'
import { getPanels } from '../_lib/getPanels'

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
