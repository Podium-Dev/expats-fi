import test from 'node:test'
import assert from 'node:assert/strict'
import { bookingRows, checkBookings, thirtyDayEnd, type Booking } from '../src/lib/placement-planner'
import type { GuideProvider } from '../src/payload-types'

const guides = [
  { id: 20, title: 'Moving' },
  { id: 28, title: 'Accommodation' },
]
const b: Booking = {
  id: 1,
  guide: 20,
  name: 'Example',
  state: 'Published',
  start: '2027-01-01',
  end: '2027-01-12',
}

test('one-day requests include the final booked day and ignore the following day', () => {
  const day = checkBookings(b.end, b.end, guides, [b])!
  assert.equal(day.results[0].covered, 1)
  assert.deepEqual(day.results[0].gaps, [])
  assert.equal(day.results[1].covered, 0)
  assert.equal(checkBookings('2027-01-13', '2027-01-13', guides, [b])!.results[0].matches.length, 0)
})
test('overlapping ranges cover each calendar day once and leave exact gaps', () => {
  const result = checkBookings('2027-01-05', '2027-01-31', guides, [
    b,
    { ...b, id: 2, start: b.end, end: '2027-01-16' },
    { ...b, id: 3, start: '2027-01-20', end: '2027-02-01' },
    { ...b, id: 4, start: '2027-01-17', end: '2027-01-19', state: 'Paused' },
  ])!
  assert.equal(result.days, 27)
  assert.equal(result.results[0].covered, 24)
  assert.deepEqual(result.results[0].gaps, [{ start: '2027-01-17', end: '2027-01-19' }])
})
test('draft dates do not replace published dates or include internal material', () => {
  const current = {
    id: 3,
    name: 'First',
    guide: 20,
    placement: 'sponsored',
    startsOn: b.start,
    endsOn: b.end,
    _status: 'published',
    internalNotes: 'secret',
  } as GuideProvider
  const bookings = bookingRows([current], [{ ...current, _status: 'draft', endsOn: '2027-01-31' }])
  assert.equal(bookings.length, 2)
  assert.equal(checkBookings(b.start, '2027-01-31', guides, bookings)!.results[0].covered, 12)
  assert.doesNotMatch(JSON.stringify(bookings), /secret/)
})
test('invalid ranges and missing guide details prompt a check', () => {
  assert.equal(thirtyDayEnd('2028-02-01'), '2028-03-01')
  assert.equal(thirtyDayEnd('2027-03-16'), '2027-04-14')
  assert.equal(checkBookings('2027-02-29', '2027-03-03', guides, [b]), null)
  assert.equal(checkBookings(b.end, b.start, guides, [b]), null)
  assert.equal(
    checkBookings(b.start, b.end, guides, [
      { ...b, end: '' },
      { ...b, id: 2, guide: 99 },
    ])!.unknown.length,
    2,
  )
})
