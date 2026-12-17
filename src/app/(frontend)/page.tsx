import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import { defaultSocialLinks } from '@/globals/SocialLinks'
import { Ticker } from './_components/Ticker'
import { FeedbackLink } from './_components/home/FeedbackLink'
import { FeedCard, type FeedCardItem } from './_components/home/FeedCard'
import { KudosCard } from './_components/home/KudosCard'
import { QuickLinks } from './_components/home/QuickLinks'
import { SearchBar } from './_components/home/SearchBar'
import { toKudosItem } from './_lib/posts'
import { getIntro } from './_lib/getIntro'
import { getWelcomeTitle } from './_lib/getWelcomeTitle'
import { SectionHeader } from './_components/home/SectionHeader'
import { getOfNote } from './_lib/getOfNote'
import {
  quickLinks as placeholderQuickLinks,
} from './_components/home/placeholderData'

// Always read the latest content from Payload, so edits show without waiting for a rebuild
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayload({ config: await config })

  // Edited in Payload (Home page → Quick links); placeholder list if it's empty
  const quickLinksGlobal = await payload.findGlobal({ slug: 'quick-links', depth: 0 })
  const quickLinks = quickLinksGlobal.items?.length
    ? quickLinksGlobal.items.map(({ label, link, style }) => ({
        label,
        href: link,
        variant: style === 'highlight' || style === 'dark' ? style : undefined,
      }))
    : placeholderQuickLinks

  // Edited in Payload (Home page → Call-out boxes)
  const calloutsGlobal = await payload.findGlobal({ slug: 'callouts', depth: 0 })
  const callouts = (calloutsGlobal.boxes ?? []).map(({ id, title, text, link, colour }) => ({
    id,
    title,
    text,
    href: link,
    variant: colour === 'orange' || colour === 'mint' || colour === 'cream' ? colour : undefined,
  }))

  // Edited in Payload (Options → Social links); any blank link falls back to the default profile
  const socialGlobal = await payload.findGlobal({ slug: 'social-links', depth: 0 })
  const socialLinks = {
    linkedin: socialGlobal.linkedin || defaultSocialLinks.linkedin,
    x: socialGlobal.x || defaultSocialLinks.x,
    instagram: socialGlobal.instagram || defaultSocialLinks.instagram,
  }

  const news = await payload.find({
    collection: 'news',
    where: { _status: { equals: 'published' } },
    sort: '-publishedDate',
    limit: 2,
    depth: 1,
  })

  const kudos = await payload.find({
    collection: 'kudos',
    where: { _status: { equals: 'published' } },
    sort: '-publishedDate',
    limit: 1,
    depth: 2,
  })

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/London',
  })

  const [welcomeTitle, homeIntro, ofNote] = await Promise.all([
    getWelcomeTitle(),
    getIntro('home-page'),
    getOfNote(),
  ])


  return (
    <div className="dashboard">
      <Ticker />

      <section className="welcome">
        <div className="welcome__inner container">
          <div className="welcome__top">
            <h1 className="welcome__title">{welcomeTitle}</h1>
            <p className="welcome__date">{today}</p>
          </div>
          <p className="welcome__intro">{homeIntro}</p>
        </div>
      </section>

      <div className="container">
        <SearchBar />

        <div className="dashboard__grid">
          <div className="dashboard__main">
            <section>
              <SectionHeader title="Latest" linkLabel="All latest" href="/latest" />
              {news.docs.length === 0 ? (
                <p className="dashboard__empty">No posts yet. Add one in the admin panel.</p>
              ) : (
                <div className="feed">
                  {news.docs.map((doc) => (
                    <FeedCard key={doc.id} item={doc as unknown as FeedCardItem} />
                  ))}
                </div>
              )}
            </section>

          </div>

          <aside className="dashboard__aside">
            {ofNote && (
              <section className="dashboard__of-note">
                <SectionHeader title={ofNote.sectionTitle} />
                <div className="of-note">
                  {ofNote.notices.map((notice) => (
                    <FeedbackLink
                      key={notice.id}
                      href={notice.href}
                      title={notice.title}
                      text={notice.text}
                      variant={notice.variant}
                    />
                  ))}
                </div>
              </section>
            )}

            <section className="dashboard__quick-links">
              <QuickLinks links={quickLinks} socials={socialLinks} />
            </section>

            <section>
              <SectionHeader title="Kudos board" linkLabel="All kudos" href="/kudos-board" />
              {kudos.docs.length === 0 ? (
                <p className="dashboard__empty">No kudos posts yet. Add one in the admin panel.</p>
              ) : (
                <KudosCard item={toKudosItem(kudos.docs[0])} />
              )}
            </section>

            <section className="dashboard__callouts">
              {callouts.map((box) => (
                <FeedbackLink key={box.id} href={box.href} title={box.title} text={box.text} variant={box.variant} />
              ))}
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}
