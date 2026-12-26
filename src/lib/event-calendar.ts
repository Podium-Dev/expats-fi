import { calendarText, timestamp, iCalendar } from './ical'
import type { CityEvent } from '../data/events'
import { sessionDays, shiftDay, validDay } from './events'
import { absoluteUrl } from './seo'

// Try both Helsinki offsets and round-trip each candidate. Ambiguous and
// nonexistent clock times get a date reminder rather than an invented instant.
const clock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Helsinki',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hourCycle: 'h23',
  hour: '2-digit',
  minute: '2-digit',
})
function localTime(date: string, time: string) {
  const local = date + 'T' + time + ':00'
  const matches = ['+02:00', '+03:00']
    .map((offset) => local + offset)
    .filter((iso) => clock.format(new Date(iso)) === date + ' ' + time)
  return matches.length === 1 ? matches[0] : null
}

type Timing = Pick<CityEvent, 'startDate' | 'endDate' | 'timeLabel' | 'sessionDates'>

export function eventTimes(event: Timing, day: string) {
  const range = /^([01]\d|2[0-3]):([0-5]\d)\s*[–-]\s*([01]\d|2[0-3]):([0-5]\d)$/.exec(event.timeLabel.trim())
  if (!range || !validDay(day)) return null
  const startDate = localTime(day, range[1] + ':' + range[2])
  const endDate = localTime(day, range[3] + ':' + range[4])
  if (!startDate || !endDate || startDate >= endDate) return null
  return { startDate, endDate }
}

export function eventSchemaDates(event: Timing, next: string) {
  if (event.sessionDates?.trim() || event.startDate === event.endDate) {
    return eventTimes(event, next) ?? { startDate: next, endDate: next }
  }
  return { startDate: event.startDate, endDate: event.endDate }
}

export function reminderDays(event: Timing, today: string) {
  const sessions = sessionDays(event.sessionDates)
  if (sessions.length) return sessions.filter((day) => day >= today)
  const first = today > event.startDate ? today : event.startDate
  const dates: string[] = []
  // For long-running exhibitions, offer the next fortnight at a time.
  for (let day = first; day <= event.endDate && dates.length < 14; day = shiftDay(day, 1)) dates.push(day)
  return dates
}

export function calendarFile(event: CityEvent, day: string, now: Date) {
  const times = eventTimes(event, day)
  const page = absoluteUrl('/events/' + encodeURIComponent(event.slug) + '/')
  const description = [
    event.timeLabel + ' (Helsinki time)',
    event.price,
    event.bookingNote,
    event.sourceUrl,
    page,
  ].join('\n')
  return iCalendar([
    [
      'BEGIN:VEVENT',
      'UID:' + encodeURIComponent(event.slug) + '-' + day + '@expats.fi',
      'DTSTAMP:' + timestamp(now),
      ...(times
        ? ['DTSTART:' + timestamp(new Date(times.startDate)), 'DTEND:' + timestamp(new Date(times.endDate))]
        : [
            'DTSTART;VALUE=DATE:' + day.replaceAll('-', ''),
            'DTEND;VALUE=DATE:' + shiftDay(day, 1).replaceAll('-', ''),
            'TRANSP:TRANSPARENT',
          ]),
      'SUMMARY:' + calendarText(event.title),
      'LOCATION:' + calendarText(event.location + ', ' + event.address),
      'DESCRIPTION:' + calendarText(description),
      'URL:' + page,
      'END:VEVENT',
    ],
  ])
}
