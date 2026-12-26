import assert from 'node:assert/strict'
import test from 'node:test'
import { winterEvents } from '../src/data/winter-events'
import { calendarFile, eventTimes, eventSchemaDates, reminderDays } from '../src/lib/event-calendar'
import {
  eventsInWindow,
  eventDay,
  eventCity,
  sessionDays,
  validateSessionDates,
  eventOfferJsonLd,
} from '../src/lib/events'

const cafe = winterEvents.find((e) => e.slug.includes('lumo'))!
const fair = winterEvents.find((e) => e.slug.includes('matka'))!
const games = winterEvents.find((e) => e.slug.includes('board-games'))!

test('map stored instants to the actual winter and summer dates in Helsinki', () => {
  assert.equal(eventDay('2026-12-28T22:00:00Z'), '2026-12-29')
  assert.equal(eventDay('2026-12-28T21:59:59Z'), '2026-12-28')
  assert.equal(eventDay(new Date('2027-05-23T21:00:00Z')), '2027-05-24')
  assert.equal(eventDay('2027-01-03'), '2027-01-03')
  assert.equal(eventDay(null), '')
  assert.equal(eventDay('invalid'), '')
})

test('winter calendar has real, sorted, distinct dates, published sources and venue coordinates', () => {
  assert.equal(winterEvents.length, 16)
  assert.equal(new Set(winterEvents.map((e) => e.slug)).size, winterEvents.length)
  for (const event of winterEvents) {
    assert.equal(validateSessionDates(event.sessionDates, event), true)
    assert.equal(new URL(event.sourceUrl).protocol, 'https:')
    assert.ok(eventCity(event.address))
    assert.ok(event.coordinates && event.coordinates.latitude > 60 && event.coordinates.longitude > 24)
  }
  assert.equal(sessionDays(cafe.sessionDates).length, 19)
  assert.equal(sessionDays(games.sessionDates).length, 20)
  assert.equal(eventCity(cafe.address), 'Vantaa')
  assert.equal(eventCity(winterEvents[0].address), 'Espoo')
})

test('editors can save a continuous event but cannot enter impossible, missing or unordered sessions', () => {
  const fields = { startDate: '2027-02-01', endDate: '2027-03-01' }
  assert.equal(validateSessionDates('', fields), true)
  assert.equal(validateSessionDates(' 2027-02-01\r\n\r\n2027-03-01  ', fields), true)
  for (const bad of [
    '2027-02-01\n2027-02-29\n2027-03-01',
    '2027-02-01\n2027-02-01\n2027-03-01',
    '2027-03-01\n2027-02-01',
    '2027-03-01',
    '2027-02-01',
    '2027-2-1\n2027-03-01',
  ]) {
    assert.equal(typeof validateSessionDates(bad, fields), 'string')
  }
})

test('a session on another date never appears in today, weekend or a holiday gap', () => {
  const holiday = new Date('2027-03-29T08:00:00Z')
  for (const when of ['today', 'weekend', 'week', '2027-03-29']) {
    assert.deepEqual(eventsInWindow([cafe], when, holiday), [])
  }
  assert.equal(eventsInWindow([cafe], '', holiday)[0].startDate, '2027-04-05')
  assert.deepEqual(eventsInWindow([games], '2027-05-06', holiday), [])
  const first = eventsInWindow([games], '', holiday)
  assert.equal(eventsInWindow(first, '2027-05-13', holiday)[0].endDate, '2027-05-13')
  assert.equal(eventsInWindow([fair], 'weekend', new Date('2027-01-19')).length, 1)
  assert.equal(eventsInWindow([fair], '2027-01-23', new Date('2027-01-22')).length, 1)
  assert.deepEqual(eventsInWindow([fair], '2027-01-23', new Date('2027-01-25')), [])
  assert.deepEqual(eventsInWindow([cafe], '', new Date('2027-05-24T21:00:00Z')), [])
})

test('calendar and schema use real Helsinki offsets, including after the clock change', () => {
  assert.equal(eventSchemaDates(cafe, '2027-03-22').startDate, '2027-03-22T18:00:00+02:00')
  assert.equal(eventSchemaDates(cafe, '2027-04-05').startDate, '2027-04-05T18:00:00+03:00')
  assert.deepEqual(eventSchemaDates(fair, '2027-01-23'), { startDate: '2027-01-22', endDate: '2027-01-24' })
  for (const date of ['2027-03-28', '2027-10-31'])
    assert.equal(eventTimes({ ...cafe, timeLabel: '03:00–04:00' }, date), null)
  assert.equal(eventTimes({ ...cafe, timeLabel: '23:30–01:00' }, '2027-05-03'), null)
  assert.deepEqual(reminderDays(fair, '2027-01-23'), ['2027-01-23', '2027-01-24'])
  assert.deepEqual(reminderDays(cafe, '2027-05-18'), ['2027-05-24'])
  assert.deepEqual(reminderDays(cafe, '2027-05-25'), [])
  assert.equal(eventOfferJsonLd({ ...fair, soldOut: true }).availability, 'https://schema.org/SoldOut')
})

test('iCalendar uses CRLF, escaped text, stable per-session IDs and UTF-8 lines of at most 75 octets', () => {
  const now = new Date('2027-01-01T10:11:12.000Z')
  const download = calendarFile(
    { ...cafe, title: 'Kahvi; tee, lääke\\ 🍂'.repeat(12) + '\r\nBEGIN:VALARM' },
    '2027-05-17',
    now,
  )
  assert.ok(download.endsWith('END:VCALENDAR\r\n'))
  assert.ok(download.includes('DTSTART:20270517T150000Z\r\nDTEND:20270517T160000Z'))
  assert.ok(download.includes('DTSTAMP:20270101T101112Z'))
  assert.ok(download.includes('UID:' + cafe.slug + '-2027-05-17@expats.fi'))
  assert.ok(!download.includes('\r\nBEGIN:VALARM'))
  assert.ok(!download.includes('\ufffd'))
  assert.ok(download.replaceAll('\r\n ', '').includes('Kahvi\\; tee\\, lääke\\\\ 🍂'))
  for (const line of download.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75)
  const reminder = calendarFile(fair, '2027-01-24', now)
  assert.ok(reminder.includes('DTSTART;VALUE=DATE:20270124\r\nDTEND;VALUE=DATE:20270125'))
  assert.ok(reminder.includes('TRANSP:TRANSPARENT'))
})
