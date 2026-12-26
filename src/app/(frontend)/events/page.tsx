import { eventDates } from '@/lib/display-date'
import { eventsInWindow, helsinkiDateKey, shiftDay, validDay } from '@/lib/events'
import type { Metadata } from 'next'
import Link from 'next/link'

import { EventCard } from '@/components/EventCard'
import { EventsMap } from '@/components/EventsMap'
import { HeroBackdrop } from '@/components/HeroBackdrop'
import { HubStructuredData } from '@/components/HubStructuredData'
import { JouluCallout } from '@/components/JouluCallout'
import { eventCategories } from '@/data/events'
import { getEvents } from '@/lib/content'
import { socialMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = socialMetadata({
  title: 'Events in Helsinki, Espoo and Vantaa',
  description:
    'Find free and family events, concerts and places to practise Finnish in Helsinki, Espoo and Vantaa. Check dates, save a session and plan your route.',
  path: '/events/',
  image: '/images/heroes/events-evening-gathering.webp',
})

function first(value?: string | string[]) {
  return (Array.isArray(value) ? value[0] || '' : value || '').trim().slice(0, 120)
}

function searchText(value: string) {
  return value.toLocaleLowerCase('en').normalize('NFD').replace(/\p{M}/gu, '')
}

const dateName = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const [selected, category, cost, q] = [params.when, params.category, params.cost, params.q].map(first)
  const now = new Date()
  const today = helsinkiDateKey(now)
  const dates = Array.from({ length: 60 }, (_, i) => shiftDay(today, i + 1))
  const when = ['today', 'week', 'weekend'].includes(selected) || validDay(selected) ? selected : ''
  if (validDay(when) && !dates.includes(when)) dates.push(when)
  const allEvents = await getEvents({ upcoming: true })
  const query = searchText(q)
  const filteredEvents = eventsInWindow(allEvents, when, now).filter((event) => {
    if (category && event.category !== category) return false
    if (cost === 'free' && !event.free) return false
    if (cost === 'family' && !event.familyFriendly) return false
    if (
      query &&
      !searchText(
        `${event.title} ${event.blurb} ${event.location} ${event.address} ${event.district} ${event.category}`,
      ).includes(query)
    )
      return false
    return true
  })
  const featured = filteredEvents.find((event) => event.featured) || filteredEvents[0]
  const resultCopy = category
    ? {
        eyebrow: category,
        title: `${category} in the Helsinki region`,
        intro: 'A focused look at what is happening, with the location and practical details ready.',
      }
    : cost === 'family'
      ? {
          eyebrow: 'Family-friendly',
          title: 'Events that work with the kids',
          intro: 'Days out and happenings where bringing the younger crew makes sense.',
        }
      : cost === 'free'
        ? {
            eyebrow: 'Free entry',
            title: 'Good plans that cost nothing to enter',
            intro: 'Markets, gatherings and city happenings without the ticket price.',
          }
        : q
          ? {
              eyebrow: 'Search results',
              title: `Matches for “${q}”`,
              intro: 'The closest matches from the Helsinki region calendar.',
            }
          : {
              eyebrow: 'Curated and checked',
              title: 'Upcoming in the Helsinki region',
              intro: 'Browse everything coming up or choose a category that suits the day.',
            }
  const hasFilters = Boolean(category || cost || q || when)
  const branches = [
    ...eventCategories.map((item) => ({
      count: allEvents.filter((event) => event.category === item).length,
      href: `/events/?category=${encodeURIComponent(item)}#events-listing`,
      label: item,
      active: category === item,
    })),
    {
      count: allEvents.filter((event) => event.familyFriendly).length,
      href: '/events/?cost=family#events-listing',
      label: 'Family-friendly',
      active: cost === 'family',
    },
  ]

  return (
    <main id="main" className="directory-first">
      <HubStructuredData
        name="Events in Helsinki"
        description="Upcoming events, festivals, markets and gatherings in Helsinki, with practical details and transport tips."
        path="/events/"
        items={filteredEvents
          .slice(0, 50)
          .map((event) => ({ name: event.title, path: `/events/${event.slug}/` }))}
      />
      <header className="events-hero photo-hero photo-hero--dark">
        <HeroBackdrop src="/images/heroes/events-evening-gathering.webp" position="center 48%" />
        <div className="shell events-hero__inner">
          <div>
            <p className="eyebrow">Helsinki · Espoo · Vantaa</p>
            <h1>
              What’s on in <em>Helsinki?</em>
            </h1>
            <p>
              Find a Finnish conversation group, take the kids skating or catch a concert. Pick a date and
              save it to your calendar. All times are local.
            </p>
          </div>
          {featured && (
            <div className="events-hero__spotlight">
              <span>Coming up</span>
              <strong>{featured.title}</strong>
              <p>
                {eventDates(featured)} · {featured.location}
              </p>
              <Link href={`/events/${featured.slug}/`}>See the plan →</Link>
            </div>
          )}
        </div>
      </header>
      <div className="shell early-search">
        <div className="quick-links">
          <Link href="/events/?when=today#events-listing">Today</Link>
          <Link href="/events/?when=weekend#events-listing">This weekend</Link>
          <Link href="/events/?when=week#events-listing">Next 7 days</Link>
          <Link href="/events/?cost=free#events-listing">Free entry</Link>
          <Link href="/finnish-year/public-holidays-2027/">Public holidays</Link>
        </div>
        <form
          className="filter-form events-filter"
          action="/events/#events-listing"
          method="get"
          role="search"
          data-analytics-event="search_submitted"
          data-analytics-section="events"
        >
          <label>
            Search
            <input name="q" maxLength={120} defaultValue={q} placeholder="Library, Espoo…" />
          </label>
          <label>
            Category
            <select name="category" defaultValue={category}>
              <option value="">All categories</option>
              {eventCategories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Good for
            <select name="cost" defaultValue={cost}>
              <option value="">Everyone</option>
              <option value="free">Free entry</option>
              <option value="family">Families</option>
            </select>
          </label>
          <label>
            When
            <select name="when" defaultValue={when}>
              <option value="">All dates</option>
              <option value="today">Today</option>
              <option value="weekend">This weekend</option>
              <option value="week">Next 7 days</option>
              <optgroup label="Choose a day">
                {dates.map((day) => (
                  <option value={day} key={day}>
                    {dateName.format(new Date(day))}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>
          <button type="submit">Find events</button>
        </form>
      </div>
      <section
        className="shell events-listing filter-target"
        id="events-listing"
        aria-label="Upcoming Helsinki events"
      >
        <div className="events-listing__heading">
          <div className="filter-results-copy">
            <p className="eyebrow">{resultCopy.eyebrow}</p>
            <h2>
              {when === 'today'
                ? 'Today in the Helsinki region'
                : when === 'weekend'
                  ? 'This weekend'
                  : when === 'week'
                    ? 'Over the next seven days'
                    : validDay(when)
                      ? dateName.format(new Date(when))
                      : resultCopy.title}
            </h2>
            <p>{resultCopy.intro}</p>
          </div>
          <div className="filter-results-status">
            <p aria-live="polite">
              {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'} found
            </p>
            {hasFilters && <Link href="/events/#events-listing">Show everything</Link>}
          </div>
        </div>

        <EventsMap events={filteredEvents} />
        {filteredEvents.length ? (
          <div className="event-grid">
            {filteredEvents.map((event) => (
              <EventCard event={event} key={event.slug} />
            ))}
          </div>
        ) : allEvents.length ? (
          <div className="empty-state">
            <h2>
              No events match <em>those filters</em>
            </h2>
            <p>
              Try another category or <Link href="/events/#events-listing">see all upcoming events</Link>. For
              more ideas, check the <a href="https://tapahtumat.hel.fi/en/">city event calendar</a>.
            </p>
          </div>
        ) : (
          <div className="empty-state">
            <h2>No upcoming listings just now</h2>
            <p>
              In the meantime, see{' '}
              <a href="https://www.hel.fi/en/culture-and-leisure/events-and-hobbies">
                the City of Helsinki’s events calendar
              </a>{' '}
              for current plans.
            </p>
          </div>
        )}
        <div className="event-source-note">
          <strong>Plans can change.</strong>
          <p>
            We link every listing to its organiser or a trusted city source. Check the official page before
            travelling or buying a ticket.
          </p>
        </div>
      </section>

      <JouluCallout />
      <section className="shell event-branches" aria-labelledby="browse-events-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Choose your mood</p>
            <h2 id="browse-events-heading">What sounds good?</h2>
          </div>
        </div>
        <div className="event-branch-grid">
          {branches.map((item) => (
            <Link key={item.label} href={item.href} aria-current={item.active ? 'page' : undefined}>
              <strong>{item.label}</strong>
              <span>
                {item.count} upcoming {item.count === 1 ? 'pick' : 'picks'} →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
