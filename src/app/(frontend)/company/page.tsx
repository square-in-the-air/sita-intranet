import React from 'react'

import { LinkPanels } from '../_components/LinkPanels'
import { Objectives } from '../_components/Objectives'
import { PageHero } from '../_components/PageHero'
import { pageIntros } from '../_components/pageIntros'
import { getObjectives, getPanels } from '../_lib/getPanels'

export const metadata = { title: 'Company | SITA Intranet' }

export default async function ResourcesPage() {
  const [panelsFromAdmin, objectivesFromAdmin] = await Promise.all([getPanels('resources'), getObjectives()])

  return (
    <>
      <PageHero title="Company" intro={pageIntros.company} />
      <div className="page container">
        {objectivesFromAdmin && <Objectives {...objectivesFromAdmin} />}
        {panelsFromAdmin && <LinkPanels panels={panelsFromAdmin} />}
      </div>
    </>
  )
}
