import React from 'react'

import { LinkPanels } from '../_components/LinkPanels'
import { Objectives } from '../_components/Objectives'
import { PageHero } from '../_components/PageHero'
import { getIntro } from '../_lib/getIntro'
import { getObjectives, getPanels } from '../_lib/getPanels'

// Always read the latest content from Payload, so edits show without waiting for a rebuild
export const dynamic = 'force-dynamic'

export const metadata = { title: 'Company | SITA Intranet' }

export default async function ResourcesPage() {
  const [panelsFromAdmin, objectivesFromAdmin, intro] = await Promise.all([
    getPanels('resources'),
    getObjectives(),
    getIntro('resources'),
  ])

  return (
    <>
      <PageHero title="Company" intro={intro} />
      <div className="page container">
        {objectivesFromAdmin && <Objectives {...objectivesFromAdmin} />}
        {panelsFromAdmin && <LinkPanels panels={panelsFromAdmin} />}
      </div>
    </>
  )
}
