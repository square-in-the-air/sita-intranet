import type { GlobalConfig } from 'payload'
import { revalidatePath } from 'next/cache'

import { staffOrEditor } from '@/access/staff'

// The call-out boxes on the right of the homepage. Add as many as you like, drag to reorder.
export const Callouts: GlobalConfig = {
  slug: 'callouts',
  label: 'Call-out boxes',
  access: {
    read: staffOrEditor,
  },
  admin: {
    group: 'Home page',
    description:
      'The boxes on the right of the homepage. Add a box, give it a title, some text and a link, then save.',
  },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidatePath('/', 'page')
        } catch {
          // Not running inside Next (e.g. a seed script)
        }
      },
    ],
  },
  fields: [
    {
      name: 'boxes',
      type: 'array',
      labels: { singular: 'Box', plural: 'Boxes' },
      admin: {
        initCollapsed: true,
        components: { RowLabel: '/globals/components/NavRowLabel#NavRowLabel' },
      },
      fields: [
        { name: 'title', type: 'text', required: true, maxLength: 60 },
        { name: 'text', type: 'textarea', required: true, maxLength: 120 },
        {
          name: 'link',
          type: 'text',
          required: true,
          admin: {
            description: 'Where the box goes, e.g. a form URL or a page on the Hub (/company).',
          },
        },
        {
          name: 'colour',
          type: 'select',
          defaultValue: 'yellow',
          options: [
            { label: 'Yellow', value: 'yellow' },
            { label: 'Orange', value: 'orange' },
            { label: 'Light green', value: 'mint' },
            { label: 'Beige', value: 'cream' },
          ],
        },
      ],
    },
  ],
}
