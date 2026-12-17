import type { GlobalConfig } from 'payload'
import { revalidatePath } from 'next/cache'

import { staffOrEditor } from '@/access/staff'

// The "Of note" section above Quick links on the homepage: an editable title and a list of notice boxes
export const OfNote: GlobalConfig = {
  slug: 'of-note',
  label: 'Notices',
  access: {
    read: staffOrEditor,
  },
  admin: {
    group: 'Home page',
    description: 'The section above Quick links on the homepage. With no notices, the whole section is hidden.',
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
      name: 'sectionTitle',
      label: 'Section title',
      type: 'text',
      maxLength: 40,
      admin: { description: 'The heading above the notices. Leave blank to use “Of note”.' },
    },
    {
      name: 'notices',
      type: 'array',
      labels: { singular: 'Notice', plural: 'Notices' },
      admin: {
        description: 'Add as many as you like, drag to reorder. With no notices the whole section is hidden.',
        initCollapsed: true,
        components: { RowLabel: '/globals/components/NavRowLabel#NavRowLabel' },
      },
      fields: [
        { name: 'title', type: 'text', required: true, maxLength: 60 },
        { name: 'text', type: 'textarea', required: true, maxLength: 300 },
        {
          name: 'link',
          type: 'text',
          admin: {
            description: 'Optional. Where the notice goes, e.g. a page on the Hub (/company) or a full URL. Leave empty for a plain notice.',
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
