import type { CollectionConfig } from 'payload'

import { staffOrEditor } from '@/access/staff'

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Event', plural: 'What’s On' },
  admin: {
    group: 'Posts',
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'organiser'],
    description: 'Shown on the What’s On page and in the What’s On box on the homepage.',
  },
  access: {
    read: staffOrEditor,
  },
  defaultSort: 'date',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'date',
      type: 'date',
      required: true,
      admin: {
        date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' },
      },
    },
    {
      name: 'organiser',
      type: 'relationship',
      relationTo: 'people',
      admin: {
        position: 'sidebar',
        description: 'Optional. Shown on the date line of the event card. Leave empty to show no organiser.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        rows: 10,
        description: 'Write as much as you like. The What’s On cards show all of it.',
      },
    },
  ],
}
