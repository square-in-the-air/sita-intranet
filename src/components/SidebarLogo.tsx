import React from 'react'
import type { ServerProps } from 'payload'

import { getAdminLogo } from './getAdminLogo'

// Site logo above the "Dashboard" link in the sidebar. Clicking it goes to the site's home page.
export async function SidebarLogo({ payload }: ServerProps) {
  const logo = await getAdminLogo(payload)

  return (
    <div className="admin-logo admin-logo--sidebar">
      {/* Plain link: the site is a separate part of the app from the admin */}
      <a href="/" className="admin-logo__link" aria-label="Go to the home page">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo.url} alt={logo.alt} />
      </a>
    </div>
  )
}
