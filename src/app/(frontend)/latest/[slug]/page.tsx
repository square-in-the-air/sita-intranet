import { getPayload } from 'payload'
import { notFound } from 'next/navigation'
import React from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'

import config from '@/payload.config'
import { Article, formatArticleDate } from '../../_components/Article'

const getArticle = async (slug: string) => {
  const payload = await getPayload({ config: await config })
  const result = await payload.find({
    collection: 'news',
    where: {
      slug: { equals: slug },
      _status: { equals: 'published' },
    },
    limit: 1,
    // 2 so the author's photo comes through
    depth: 2,
  })
  return result.docs[0] ?? null
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getArticle((await params).slug)
  return { title: article ? `${article.title} | SITA Intranet` : 'Latest | SITA Intranet' }
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getArticle((await params).slug)
  if (!article) notFound()

  const image = article.heroImage && typeof article.heroImage === 'object' ? article.heroImage : null
  const authorDoc = article.author && typeof article.author === 'object' ? article.author : null
  // A custom author name replaces the author's own name
  const author = article.authorName?.trim() || authorDoc?.name || null
  const headshot = authorDoc?.headshot && typeof authorDoc.headshot === 'object' ? authorDoc.headshot : null
  const authorImage = article.authorImage && typeof article.authorImage === 'object' ? article.authorImage : null
  // The author's own headshot first, then the image added to this post
  const authorPhoto = headshot ?? authorImage

  return (
    <Article
      title={article.title}
      author={author}
      authorPhoto={authorPhoto}
      date={formatArticleDate(article.publishedDate)}
      image={image}
      backHref="/latest"
      backLabel="Back to latest"
    >
      {article.content && <RichText data={article.content} />}
    </Article>
  )
}
