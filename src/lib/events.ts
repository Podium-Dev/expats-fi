import type { CityEvent } from '@/data/events'

const helsinki = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Helsinki',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export function helsinkiDateKey(date = new Date()) {
  return helsinki.format(date)
}

export function isPastEvent(endDate: string, date = new Date()) {
  return endDate < helsinkiDateKey(date)
}

export function eventOfferJsonLd(
  event: Pick<CityEvent, 'soldOut' | 'free' | 'offerPrice' | 'offerUrl' | 'sourceUrl'>,
) {
  const price = event.free ? 0 : event.offerPrice

  return {
    '@type': 'Offer',
    url: event.offerUrl || event.sourceUrl,
    ...(event.soldOut ? { availability: 'https://schema.org/SoldOut' } : {}),
    ...(typeof price === 'number' ? { price, priceCurrency: 'EUR' } : {}),
  }
}

export function eventDay(value: unknown) {
  if (typeof value !== 'string' && !(value instanceof Date)) return ''
  const instant = new Date(value)
  return Number.isFinite(instant.getTime()) ? helsinkiDateKey(instant) : ''
}

export function validDay(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && eventDay(value) === value
}

export function sessionDays(value?: string | null) {
  return (value || '')
    .split(/\r?\n/)
    .map((day) => day.trim())
    .filter(Boolean)
}

export function validateSessionDates(value: string | null | undefined, fields: unknown) {
  const dates = sessionDays(value)
  const { startDate, endDate } = (fields || {}) as { startDate?: string; endDate?: string }
  const start = eventDay(startDate)
  const end = eventDay(endDate)
  if (start && end && start > end) return 'The end date must be on or after the start date.'
  if (!dates.length) return true
  if (dates.some((day, i) => !validDay(day) || (i > 0 && day <= dates[i - 1]))) {
    return 'Enter real dates as YYYY-MM-DD, one per line in ascending order, without duplicates.'
  }
  if ((start && dates[0] !== start) || (end && dates.at(-1) !== end)) {
    return 'Match the first and last sessions to the event start and end dates.'
  }
  return true
}

export function shiftDay(day: string, delta: number) {
  const date = new Date(day + 'T12:00:00Z')
  date.setUTCDate(date.getUTCDate() + delta)
  return date.toISOString().slice(0, 10)
}

function dateRange(when: string, today: string) {
  if (validDay(when)) return [when, when]
  if (when === 'today') return [today, today]
  if (when === 'week') return [today, shiftDay(today, 6)]
  if (when !== 'weekend') return [today, '9999-12-31']
  const sunday = shiftDay(today, (7 - new Date(today).getUTCDay()) % 7)
  return [sunday === today ? today : shiftDay(sunday, -1), sunday]
}

export function inWindow(start: string, end: string, when: string, now = new Date()) {
  const today = helsinkiDateKey(now)
  const [from, to] = dateRange(when, today)
  return start <= to && end >= from && to >= today
}

// Keep the full set of dates on cards so a later filter can select another session.
export function eventsInWindow(events: CityEvent[], when = '', now = new Date()) {
  const today = helsinkiDateKey(now)
  const [from, to] = dateRange(when, today)
  if (to < today) return []
  return events
    .flatMap((event) => {
      const sessions = sessionDays(event.sessionDates)
      if (!sessions.length) return event.startDate <= to && event.endDate >= from ? [event] : []
      const date = sessions.find((day) => day >= from && day <= to)
      return date ? [{ ...event, startDate: date, endDate: date }] : []
    })
    .sort((a, b) => a.startDate.localeCompare(b.startDate) || a.title.localeCompare(b.title, 'en'))
}

export function eventCity(address: string) {
  return address.match(/\b(Espoo|Vantaa|Helsinki)\s*$/i)?.[1] || ''
}
