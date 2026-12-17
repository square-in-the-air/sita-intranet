import { formatFullDate } from '../../_lib/dates'
import type { EventItem } from '../../_lib/whatsOn'

export function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="event-card">
      <p className="event-card__date">
        {event.organiser}
        {event.organiser && <span className="event-card__sep"> · </span>}
        <span className="event-card__when">{formatFullDate(event.day)}</span>
      </p>
      <h3 className="event-card__title">{event.title}</h3>
      {event.description && (
        <p className="event-card__text">{event.description}</p>
      )}
    </article>
  )
}
