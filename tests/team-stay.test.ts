import test from 'node:test'
import assert from 'node:assert/strict'
import { planRooms, roomPrice, roomEnquiry } from '../src/lib/team-stay'
import { shortcutFor } from '../src/lib/discovery'

test('crew schedule separates calendar nights, apartment nights and empty beds', () => {
  const plan = planRooms(
    [
      { people: '6', nights: '14' },
      { people: '4', nights: '7' },
    ],
    '2',
  )
  assert.ok(plan)
  assert.equal(plan.nights, 21)
  assert.equal(plan.unitNights, 56)
  assert.equal(plan.held, 63)
  assert.equal(plan.unused, 0)
  assert.equal(roomPrice(plan.unitNights, { rate: '59,50', fees: '100' }), 343200)
  assert.equal(roomPrice(plan.held, { rate: '51.50', fees: '' }), 324450)
  const message = roomEnquiry(plan)
  assert.match(message, /56 apartment nights/)
  assert.match(message, /63 apartment nights/)
  assert.doesNotMatch(message, /59,50|51.50/)
})
test('unfilled beds round up and incomplete schedules or invalid quotes are never priced', () => {
  const phase = { people: '5', nights: '3' }
  assert.equal(planRooms([phase], '2')?.unused, 3)
  for (const invalid of ['', '0', '-1', '1.2', '1e2', '1000']) {
    assert.equal(planRooms([phase], invalid), null)
    assert.equal(planRooms([{ ...phase, people: invalid }], '2'), null)
    assert.equal(planRooms([{ ...phase, nights: invalid }], '2'), null)
  }
  assert.equal(planRooms([], '1'), null)
  assert.equal(planRooms(Array(13).fill(phase), '1'), null)
  for (const rate of ['0', '5.555', '0.001', '-1', '']) assert.equal(roomPrice(1, { rate, fees: '0' }), null)
  assert.equal(roomPrice(2, { rate: '21', fees: '-2' }), null)
  assert.equal(roomPrice(12 * 999 * 999, { rate: '9999999.99', fees: '50' }), null)
})
test('company housing and customs vocabulary lead to specific published advice', () => {
  for (const [query, target] of Object.entries({
    'crew housing': 'project-accommodation',
    'staff housing for construction workers': 'project-accommodation',
    'apartments for contractors': 'project-accommodation',
    'housing for new employees': 'corporate-accommodation',
    'accommodation for a new hire': 'corporate-accommodation',
    'store my belongings': 'storage-warehousing',
    'storing household goods': 'storage-warehousing',
    'bringing my car to Finland': 'importing-and-customs',
    'customs clearance Finland': 'importing-and-customs',
    työmajoitus: 'project-accommodation',
    'employee accommodation': 'corporate-accommodation',
    'corporate apartments in Finland': 'corporate-accommodation',
    pienvarasto: 'storage-warehousing',
    'self-storage Helsinki': 'storage-warehousing',
    muuttotavarat: 'importing-and-customs',
    'moving with pets': 'importing-and-customs',
  })) {
    assert.ok(shortcutFor(query)?.[2].includes(target), query)
    assert.equal(shortcutFor(query, new Set()), undefined)
  }
})

test('specific tasks do not redirect unrelated store, car or employment questions', () => {
  for (const q of [
    'store opening times',
    'new employees tax card',
    'car insurance',
    'customs job',
    'housing for refugees',
  ]) {
    assert.equal(shortcutFor(q), undefined, q)
  }
})
