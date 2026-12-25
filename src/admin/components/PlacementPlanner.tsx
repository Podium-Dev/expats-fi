'use client'

import { useState } from 'react'
import { displayDate } from '@/lib/display-date'
import { checkBookings, thirtyDayEnd, type Booking } from '@/lib/placement-planner'

const edit = '/admin/collections/guide-providers/'
function dates({ start, end }: { start: string; end: string }) {
  return start === end ? displayDate(start) : displayDate(start) + ' – ' + displayDate(end)
}

export function PlacementPlanner({
  today,
  guides,
  bookings,
}: {
  today: string
  guides: { id: number; title: string }[]
  bookings: Booking[]
}) {
  const [from, setFrom] = useState(today)
  const [to, setTo] = useState(thirtyDayEnd(today))
  const plan = checkBookings(from, to, guides, bookings)
  return (
    <details className="placement-planner">
      <summary>Check proposed sponsorship dates</summary>
      <p>
        Both dates are included in Helsinki time. Check the agreed terms before offering dates. Paused and
        draft listings are shown separately and do not count towards coverage.
      </p>
      <div className="placement-range">
        <label>
          From
          <input
            type="date"
            min="0001-01-01"
            max="9999-12-31"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
          />
        </label>
        <label>
          Through
          <input
            type="date"
            min={from || '0001-01-01'}
            max="9999-12-31"
            value={to}
            onChange={(event) => setTo(event.target.value)}
          />
        </label>
        <button
          type="button"
          onClick={() => {
            setFrom(today)
            setTo(thirtyDayEnd(today))
          }}
        >
          Next 30 days
        </button>
      </div>
      <p role="status">
        {plan
          ? plan.days +
            ' calendar ' +
            (plan.days === 1 ? 'day' : 'days') +
            ' across ' +
            guides.length +
            ' published guides.'
          : 'Choose an end date on or after the first day.'}
      </p>
      {plan && (
        <>
          {plan.unknown.map((b) => (
            <p className="placement-warning" key={b.state + b.id}>
              <a href={edit + b.id}>{b.name}</a> · {b.state} · Verify the dates and guide before offering this
              period.
            </p>
          ))}
          {plan.results.map((g) => (
            <div key={g.id} className="placement-window">
              <strong>{g.title}</strong>
              <p>
                {g.covered} of {plan.days} {plan.days === 1 ? 'day' : 'days'} with a published sponsorship
              </p>
              {g.matches.map((b) => (
                <div className="placement-window-item" key={b.state + b.id}>
                  <a href={edit + b.id}>{b.name}</a>
                  <span>
                    {b.state} · {dates(b)}
                  </span>
                </div>
              ))}
              {!!g.gaps.length && (
                <small>Without a published booking · {g.gaps.map(dates).join(' · ')}</small>
              )}
            </div>
          ))}
        </>
      )}
      <p>Uses the current booking records. This check is for planning only. It does not reserve a place.</p>
    </details>
  )
}
