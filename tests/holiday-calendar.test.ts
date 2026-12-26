import test from 'node:test'
import assert from 'node:assert/strict'
import { holidays, schoolDates, schoolYears, schoolsPath, holidayPath } from '../src/data/holiday-dates'
import { finnishYearCards } from '../src/data/finnish-year'
import { cities } from '../src/data/cities'
import { holidayCalendar } from '../src/lib/holiday-calendar'
import { shortcutFor } from '../src/lib/discovery'
import { validDay } from '../src/lib/events'

test('2027 has eight weekday dates including two eves and seven weekend dates', () => {
  assert.equal(holidays.length, 15)
  assert.deepEqual(
    holidays.filter((d) => !d.weekend).map((d) => d.date.slice(5)),
    ['01-01', '01-06', '03-26', '03-29', '05-06', '06-25', '12-06', '12-24'],
  )
  assert.deepEqual(
    holidays.filter((d) => d.eve).map((d) => d.date),
    ['2027-06-25', '2027-12-24'],
  )
  for (const { date, guide } of holidays) {
    assert.ok(validDay(date))
    if (guide)
      assert.ok(
        finnishYearCards.some((card) => card.slug === guide),
        guide,
      )
  }
  assert.equal(holidayCalendar('finland-holidays-2027')?.match(/BEGIN:VEVENT/g)?.length, 15)
  assert.equal(holidayCalendar('finland-holidays-2028'), null)
})

test('term calendars use the municipality’s date ranges, with an exclusive iCalendar end', () => {
  const keys = (rows: { slug: string }[]) => rows.map((r) => r.slug).sort()
  assert.deepEqual(keys(schoolYears), keys(cities))
  for (const city of schoolYears) {
    assert.equal(city.autumnStart, '2027-08-11')
    const records = schoolDates(city)
    assert.equal(records.length, 6)
    assert.ok(
      records.every(
        (entry, i) =>
          validDay(entry.start) &&
          validDay(entry.end) &&
          entry.start <= entry.end &&
          (i === 0 || entry.start > records[i - 1].end),
      ),
    )
    const file = holidayCalendar('school-' + city.slug + '-2027')!
    assert.equal(file.match(/BEGIN:VEVENT/g)?.length, 6)
    assert.equal(new Set(file.match(/UID:[^\r]+/g)).size, 6)
    assert.ok(file.includes('DTSTART;VALUE=DATE:20270605\r\nDTEND;VALUE=DATE:20270606'))
    assert.ok(
      file.includes(
        'DTSTART;VALUE=DATE:20271223\r\nDTEND;VALUE=DATE:202801' +
          (['turku', 'tampere'].includes(city.slug) ? '10' : '08'),
      ),
    )
    assert.equal(file.match(/TRANSP:TRANSPARENT/g)?.length, 6)
  }
  assert.equal(holidayCalendar('school-helsinki-2027?name=example'), null)
  assert.equal(holidayCalendar('school-random-2027'), null)
})

test('school breaks and national holidays have separate destinations', () => {
  for (const query of [
    'hiihtoloma',
    'school holidays 2027',
    'school holidays in Finland',
    'syysloma',
    'winter break',
  ])
    assert.equal(shortcutFor(query)?.[2], schoolsPath)
  for (const query of ['bank holidays 2027', 'public holidays Finland 2027', 'Finnish holidays', 'arkipyhät'])
    assert.equal(shortcutFor(query)?.[2], holidayPath)
  assert.equal(shortcutFor('school holidays 2028'), undefined)
})
