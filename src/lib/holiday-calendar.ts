import {
  holidays,
  holidayPath,
  schoolDates,
  schoolYears,
  schoolsPath,
  datesChecked,
} from '../data/holiday-dates'
import { shiftDay } from './events'
import { calendarText, timestamp, iCalendar } from './ical'
import { absoluteUrl } from './seo'

export function holidayCalendar(slug: string) {
  const city = schoolYears.find((item) => 'school-' + item.slug + '-2027' === slug)
  const national = slug === 'finland-holidays-2027'
  if (!national && !city) return null
  const page = absoluteUrl(city ? schoolsPath + '#' + city.slug : holidayPath)
  const events = city
    ? schoolDates(city).map(({ title, start, end }) => ({
        start,
        end,
        title: city.name + ' · ' + title,
        description: 'Municipal basic education. Confirm any exceptions with your school. ' + city.source,
      }))
    : holidays.map(({ date, english, finnish, eve }) => ({
        start: date,
        end: date,
        title: english + ' · ' + finnish,
        description: eve
          ? 'Finnish bank holiday. Check your own shift and opening hours.'
          : 'Finnish public holiday. Check local opening hours and your work schedule.',
      }))
  return iCalendar(
    events.map(({ start, end, title, description }) => [
      'BEGIN:VEVENT',
      'UID:' + slug + '-' + start + '@expats.fi',
      'DTSTAMP:' + timestamp(new Date(datesChecked)),
      'DTSTART;VALUE=DATE:' + start.replaceAll('-', ''),
      'DTEND;VALUE=DATE:' + shiftDay(end, 1).replaceAll('-', ''),
      'TRANSP:TRANSPARENT',
      'SUMMARY:' + calendarText(title),
      'DESCRIPTION:' + calendarText(description),
      'URL:' + page,
      'END:VEVENT',
    ]),
  )
}
