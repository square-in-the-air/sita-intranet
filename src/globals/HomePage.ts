import type { GlobalConfig } from 'payload'
import { revalidatePath } from 'next/cache'

import { staffOrEditor } from '@/access/staff'

// Text on the homepage that isn't part of another box
export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Intro section',
  access: {
    read: staffOrEditor,
  },
  admin: {
    group: 'Home page',
    description: 'The title and intro line at the top of the homepage.',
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
      name: 'welcomeTitle',
      label: 'Title',
      type: 'text',
      maxLength: 40,
      admin: { description: 'The big heading at the top of the homepage. Leave blank to use “Welcome”.' },
    },
    {
      name: 'intro',
      label: 'Intro text',
      type: 'textarea',
      maxLength: 400,
      admin: { description: 'The short line shown under “Welcome”. Leave blank to use the default wording.' },
    },
  ],
}
