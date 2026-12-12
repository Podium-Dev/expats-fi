import type { CityEvent } from '@/data/events'

export function helsinkiDateKey(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Helsinki',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

export function isPastEvent(endDate: string, date = new Date()) {
  return endDate < helsinkiDateKey(date)
}

export function eventOfferJsonLd(event: Pick<CityEvent, 'free' | 'offerPrice' | 'offerUrl' | 'sourceUrl'>) {
  const price = event.free ? 0 : event.offerPrice

  return {
    '@type': 'Offer',
    url: event.offerUrl || event.sourceUrl,
    ...(typeof price === 'number' ? { price, priceCurrency: 'EUR' } : {}),
  }
}

export function inWindow(start: string, end: string, when: string, now = new Date()) {
  const today = helsinkiDateKey(now)
  if (when === 'today') return start <= today && end >= today
  if (when !== 'weekend') return true
  const date = new Date(today + 'T12:00:00Z')
  date.setUTCDate(date.getUTCDate() + ((7 - date.getUTCDay()) % 7))
  const sunday = date.toISOString().slice(0, 10)
  date.setUTCDate(date.getUTCDate() - 1)
  return start <= sunday && end >= date.toISOString().slice(0, 10) && end >= today
}
