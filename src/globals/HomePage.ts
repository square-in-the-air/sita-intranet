import type { GlobalConfig } from 'payload'
import { revalidatePath } from 'next/cache'

import { staffOrEditor } from '@/access/staff'

// Text on the homepage that isn't part of another box
export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Welcome and vision',
  access: {
    read: staffOrEditor,
  },
  admin: {
    group: 'Home page',
    description: 'The welcome line at the top of the homepage and the Company vision box at the bottom.',
  },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidatePath('/')
        } catch {
          // Not running inside Next (e.g. a seed script)
        }
      },
    ],
  },
  fields: [
    {
      name: 'intro',
      label: 'Intro text',
      type: 'textarea',
      maxLength: 400,
      admin: { description: 'The short line shown under “Welcome”. Leave blank to use the default wording.' },
    },
    {
      name: 'companyVision',
      label: 'Company vision box',
      type: 'group',
      admin: { description: 'The mint box at the bottom of the homepage. It links to the Company page.' },
      fields: [
        {
          name: 'label',
          label: 'Small title',
          type: 'text',
          maxLength: 40,
          admin: { description: 'Leave blank to use “Company vision”.' },
        },
        {
          name: 'text',
          label: 'Vision statement',
          type: 'textarea',
          maxLength: 240,
          admin: { description: 'Leave blank to use the default wording.' },
        },
      ],
    },
  ],
}
