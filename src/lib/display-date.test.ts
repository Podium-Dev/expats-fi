import test from 'node:test'
import assert from 'node:assert/strict'
import { datesInText, displayDate, eventDates, formatRichDates } from './display-date'

test('zero pads calendar days and uses Helsinki time for timestamps', () => {
  assert.equal(displayDate('2026-02-01'), '01-02-2026')
  assert.equal(displayDate('2026-12-31T22:30:00Z'), '01-01-2027')
  assert.equal(displayDate(new Date('2026-07-04T21:15:00Z')), '05-07-2026')
  assert.equal(displayDate('invalid'), 'Date unknown')
})
test('formats both ends of a range without changing repeated or separate dates', () => {
  const e = { startDate: '2026-12-25', endDate: '2027-01-03', dateLabel: '25 December to 3 January' }
  assert.equal(eventDates(e), '25-12-2026 – 03-01-2027')
  assert.equal(eventDates({ ...e, endDate: e.startDate }), '25-12-2026')
  assert.equal(eventDates({ ...e, dateLabel: '25 December and 3 January' }), '25-12-2026 and 03-01-2027')
  assert.equal(
    eventDates({ ...e, dateLabel: 'Saturdays, 25 December–3 January' }),
    'Saturdays, 25-12-2026 – 03-01-2027',
  )
})
test('handles written dates, shared years and leap days without inventing dates', () => {
  assert.equal(datesInText('8 Jan 2026, 6 December 1917, 2026-12-01'), '08-01-2026, 06-12-1917, 01-12-2026')
  assert.equal(datesInText('December 12, 2025 and March 1, 2026'), '12-12-2025 and 01-03-2026')
  assert.equal(datesInText('7 & 9 February 2027'), '07-02-2027 and 09-02-2027')
  assert.equal(datesInText('26–29 March 2027'), '26-03-2027 – 29-03-2027')
  assert.equal(datesInText('25 December to 6 January 2027'), '25-12-2026 – 06-01-2027')
  assert.equal(datesInText('29 February 2024, 29 February 2025, 6 May'), '29-02-2024, 29 February 2025, 6 May')
})
test('preserves links and source records', () => {
  const root = { children: [{ type: 'text', text: '7 May 2026' }], url: 'https://example.org/2026-05-07' }
  const copy = formatRichDates({ root })
  assert.equal(copy.root.children[0].text, '07-05-2026')
  assert.equal(copy.root.url, root.url)
  assert.equal(root.children[0].text, '7 May 2026')
})
