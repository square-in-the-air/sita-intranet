import React from 'react'

import { PageHero } from '../_components/PageHero'
import { ViewMore } from '../_components/ViewMore'
import { SectionHeader } from '../_components/home/SectionHeader'
import { EventCard } from '../_components/whats-on/EventCard'
import { getPastEvents, getUpcomingEvents } from '../_lib/whatsOn'

const PAGE_SIZE = 3

export const metadata = { title: 'What’s On | SITA Intranet' }

export default async function WhatsOnPage({
  searchParams,
}: {
  searchParams: Promise<{ show?: string }>
}) {
  const { show } = await searchParams
  const count = Math.max(PAGE_SIZE, Number(show) || PAGE_SIZE)

  const [{ events, hasMore }, pastEvents] = await Promise.all([getUpcomingEvents(count), getPastEvents()])

  return (
    <>
      <PageHero title="What’s on?" />
      <div className="page container">
        <div className="whats-on-page">
          <section className="whats-on-page__events">
            {events.length === 0 ? (
              <p className="whats-on-page__empty">No upcoming events yet. Add one in the admin panel.</p>
            ) : (
              <div className="whats-on-page__list">
                {events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}
            {hasMore && <ViewMore href={`/whats-on?show=${count + PAGE_SIZE}`} align="start" />}

            {pastEvents.length > 0 && (
              <div className="whats-on-page__past">
                <div className="whats-on-page__list">
                  {pastEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  )
}
