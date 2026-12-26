import { hslJourneyPlanner } from '@/lib/helsinki-transport'
import { datesInText, displayDate, eventDates } from '@/lib/display-date'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { EventLocationMap } from '@/components/EventsMap'
import { JsonLd } from '@/components/JsonLd'
import { ShareButton } from '@/components/ShareButton'
import { getEvent } from '@/lib/content'
import { reminderDays, eventTimes, eventSchemaDates } from '@/lib/event-calendar'
import './calendar.css'
import { eventOfferJsonLd, eventCity, helsinkiDateKey, isPastEvent } from '@/lib/events'
import { absoluteUrl, breadcrumbJsonLd, seoDescription } from '@/lib/seo'

export const dynamic = 'force-dynamic'
const eventSocialImage = absoluteUrl('/images/heroes/events-evening-gathering.webp')

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const event = await getEvent(slug)
  if (!event) return {}
  const hasPassed = isPastEvent(event.endDate)
  const description = seoDescription(event.blurb)
  return {
    title: event.title,
    description,
    alternates: { canonical: `/events/${event.slug}/` },
    openGraph: {
      title: event.title,
      description,
      type: 'website',
      url: `/events/${event.slug}/`,
      images: [eventSocialImage],
    },
    twitter: { card: 'summary_large_image', title: event.title, description, images: [eventSocialImage] },
    ...(hasPassed ? { robots: { index: false, follow: true } } : {}),
  }
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = await getEvent(slug)
  if (!event) notFound()
  const days = reminderDays(event, helsinkiDateKey())
  const hasPassed = !days.length
  const heading =
    days.length && event.sessionDates ? 'Next session · ' + displayDate(days[0]) : eventDates(event)
  const timing = days.length && eventTimes(event, days[0])
  const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'UTC' })
  const city = eventCity(event.address)
  const renderDate = (day: string) => (
    <li key={day}>
      <time dateTime={day}>
        {weekday.format(new Date(day))} {displayDate(day)}
      </time>
      <a
        href={`/events/${event.slug}/calendar/?date=${day}`}
        download
        rel="nofollow"
        aria-label={`Download calendar for ${displayDate(day)}`}
      >
        Download .ics
      </a>
    </li>
  )

  return (
    <main id="main">
      <div className="shell detail-shell event-detail">
        <JsonLd
          data={[
            ...(hasPassed
              ? []
              : [
                  {
                    '@context': 'https://schema.org',
                    '@type': 'Event',
                    name: event.title,
                    description: event.blurb,
                    ...eventSchemaDates(event, days[0]),
                    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
                    eventStatus: 'https://schema.org/EventScheduled',
                    url: absoluteUrl(`/events/${event.slug}/`),
                    image: eventSocialImage,
                    location: {
                      '@type': 'Place',
                      name: event.location,
                      address: {
                        '@type': 'PostalAddress',
                        streetAddress: event.address.replace(/, (Helsinki|Vantaa|Espoo)$/, ''),
                        addressLocality: city || undefined,
                        addressCountry: 'FI',
                      },
                    },
                    isAccessibleForFree: event.free,
                    offers: eventOfferJsonLd(event),
                  },
                ]),
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Events', path: '/events/' },
              { name: event.title, path: `/events/${event.slug}/` },
            ]),
          ]}
        />
        <Link className="back-link" href="/events/">
          ← All events
        </Link>
        <header className="event-detail__header">
          <div>
            <div className="event-detail__kicker">
              <span>{event.category}</span>
              {event.soldOut && <span>Sold out</span>}
              {event.free && <span>Free</span>}
              {event.familyFriendly && <span>Family-friendly</span>}
            </div>
            <h1>{event.title}</h1>
            <p>{event.blurb}</p>
            <div className="detail-share">
              <ShareButton
                contentType="event"
                path={`/events/${event.slug}/`}
                title={event.title}
                text={event.blurb}
              />
            </div>
          </div>
          <div className="event-detail__when">
            <strong>{heading}</strong>
            <span>{event.timeLabel}</span>
          </div>
        </header>
        {hasPassed && (
          <div className="verification-callout">
            <strong>This event has now wrapped up</strong>
            <p>
              We have kept the page here for anyone following an old link.{' '}
              <Link href="/events/">See what is coming up around Helsinki instead.</Link>
            </p>
          </div>
        )}
        <div className="event-detail__layout">
          <article className="event-detail__story">
            <h2>Why it’s worth going</h2>
            {event.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {event.programmeLinks?.map(({ title, url }) => (
              <p key={url}>
                <a className="text-link" href={url}>
                  {title} ↗
                </a>
              </p>
            ))}
            {!hasPassed && (
              <section className="event-calendar" aria-labelledby="calendar-title">
                <h2 id="calendar-title">Save {days.length > 1 ? 'a date' : 'to your calendar'}</h2>
                <p>
                  {timing
                    ? `${event.timeLabel} Helsinki time.`
                    : 'Date reminder only. Check the organiser’s hours before travelling.'}{' '}
                  Downloading a date does not reserve a place.
                </p>
                <ul>{days.slice(0, 3).map(renderDate)}</ul>
                {days.length > 3 && (
                  <details>
                    <summary>
                      Show {days.length - 3} more {days.length === 4 ? 'date' : 'dates'}
                    </summary>
                    <ul>{days.slice(3).map(renderDate)}</ul>
                  </details>
                )}
              </section>
            )}
            <div className="event-detail__transport">
              <p className="eyebrow">Getting there</p>
              <h2>Choose your route</h2>
              <div>
                {event.transport.map((option) => (
                  <section key={option.mode}>
                    <strong>{option.mode}</strong>
                    <p>{option.advice}</p>
                  </section>
                ))}
              </div>
              <a className="text-link" href={hslJourneyPlanner} target="_blank" rel="noreferrer">
                Open the HSL Journey Planner <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <aside className="event-detail__aside">
            <EventLocationMap event={event} />
            <div className="event-detail__facts">
              <div>
                <strong>When</strong>
                <span>
                  {heading}
                  <br />
                  {event.timeLabel}
                </span>
              </div>
              <div>
                <strong>Where</strong>
                <span>
                  {event.location}
                  <br />
                  {event.address}
                </span>
              </div>
              <div>
                <strong>Cost</strong>
                <span>{event.price}</span>
              </div>
              {event.ageNote && (
                <div>
                  <strong>Age guidance</strong>
                  <span>{event.ageNote}</span>
                </div>
              )}
              <div>
                <strong>Before you go</strong>
                <span>{event.bookingNote}</span>
              </div>
              <a className="button" href={event.sourceUrl} target="_blank" rel="noreferrer">
                Check official details ↗
              </a>
              <small>
                Source: {event.sourceName}
                <br />
                Checked {datesInText(event.lastChecked)}
              </small>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
