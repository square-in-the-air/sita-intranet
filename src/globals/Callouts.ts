import type { GlobalConfig } from 'payload'
import { revalidatePath } from 'next/cache'

import { staffOrEditor } from '@/access/staff'

// Defaults, used to pre-fill the admin and as the front-end fallback
export const defaultCallouts = {
  feedback: {
    title: 'Anonymous company feedback link',
    text: 'Think we could improve in an area? Let us know anonymously!',
    link: '#',
  },
  itProblem: {
    title: 'Report an IT problem',
    text: 'Something not working? Let us know and we’ll get it sorted.',
    email: '#',
  },
}

// Yellow call-out boxes under What's On on the homepage
export const Callouts: GlobalConfig = {
  slug: 'callouts',
  label: 'Call-out boxes',
  access: {
    read: staffOrEditor,
  },
  admin: {
    group: 'Home page',
    description: 'The yellow boxes under What’s On on the homepage.',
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
      name: 'feedback',
      label: 'Anonymous feedback box',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          defaultValue: defaultCallouts.feedback.title,
          maxLength: 60,
        },
        {
          name: 'text',
          type: 'textarea',
          required: true,
          defaultValue: defaultCallouts.feedback.text,
          maxLength: 120,
        },
        {
          name: 'link',
          type: 'text',
          required: true,
          defaultValue: defaultCallouts.feedback.link,
          admin: { description: 'Where the box goes, e.g. the feedback form URL.' },
        },
      ],
    },
    {
      name: 'itProblem',
      label: 'IT problem box',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          defaultValue: defaultCallouts.itProblem.title,
          maxLength: 60,
        },
        {
          name: 'text',
          type: 'textarea',
          required: true,
          defaultValue: defaultCallouts.itProblem.text,
          maxLength: 120,
        },
        {
          // Stored name stays `email` so the existing database column keeps working (no migration).
          name: 'email',
          label: 'Link',
          type: 'text',
          required: true,
          defaultValue: defaultCallouts.itProblem.email,
          admin: { description: 'Where the box goes, e.g. the IT problem form URL.' },
        },
      ],
    },
  ],
}
