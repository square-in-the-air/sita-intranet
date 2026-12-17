import { buildPostCollection } from './postCollection'

export const News = buildPostCollection({
  slug: 'news',
  labels: { singular: 'Post', plural: 'Latest' },
  urlPath: 'latest',
  customAuthor: true,
  group: 'Posts',
  authorDescription: 'Their name shows on the cards and above the title on the post page, unless you fill in a Custom author name. Their photo is their Headshot if they have one, otherwise the Author image.',
})
