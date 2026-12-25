import type { GuideProvider } from '@/payload-types'
import { validDay } from './guide-listings'

export type Booking = {
  id: number
  name: string
  guide: number
  state: 'Published' | 'Paused' | 'Draft'
  start: string
  end: string
}
export function bookingRows(current: GuideProvider[], latest: GuideProvider[]): Booking[] {
  return [...current.filter((p) => p._status === 'published'), ...latest.filter((p) => p._status === 'draft')]
    .filter((p) => p.placement === 'sponsored')
    .map((p) => ({
      id: p.id,
      name: p.name || 'Untitled provider',
      guide: typeof p.guide === 'number' ? p.guide : p.guide?.id,
      state: p._status === 'draft' ? 'Draft' : p.paused ? 'Paused' : 'Published',
      start: p.startsOn || '',
      end: p.endsOn || '',
    }))
}

const oneDay = 86400000
const day = (key: string) => Date.parse(key + 'T00:00:00Z') / oneDay
const key = (n: number) => new Date(n * oneDay).toISOString().slice(0, 10)
export const thirtyDayEnd = (today: string) => key(day(today) + 29)
function validRange(start: string, end: string) {
  return validDay(start) && validDay(end) && start >= '0001-01-01' && end >= start
}

// Calculate calendar-day coverage from clipped intervals. Do not double count
// simultaneous sponsors or silently hold dates for a draft or paused booking.
export function checkBookings(
  start: string,
  end: string,
  guides: { id: number; title: string }[],
  bookings: Booking[],
) {
  if (!validRange(start, end)) return null
  const first = day(start),
    last = day(end)
  const unknown = bookings.filter((b) => !validRange(b.start, b.end) || !guides.some((g) => g.id === b.guide))
  const relevant = bookings
    .filter((b) => validRange(b.start, b.end) && b.start <= end && b.end >= start)
    .sort((a, b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name, 'en'))
  const results = guides.map((guide) => {
    const matches = relevant.filter((b) => b.guide === guide.id)
    const gaps: { start: string; end: string }[] = []
    let cursor = first
    for (const b of matches) {
      if (b.state !== 'Published') continue
      if (day(b.start) > cursor) gaps.push({ start: key(cursor), end: key(day(b.start) - 1) })
      cursor = Math.max(cursor, day(b.end) + 1)
    }
    if (cursor <= last) gaps.push({ start: key(cursor), end })
    const clear = gaps.reduce((sum, gap) => sum + day(gap.end) - day(gap.start) + 1, 0)
    return { ...guide, matches, gaps, covered: last - first + 1 - clear }
  })
  return { results, unknown, days: last - first + 1 }
}
