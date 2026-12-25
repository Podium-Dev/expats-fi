import { reviewPlacements } from '../src/lib/placement-review'
import assert from 'node:assert/strict'
import test from 'node:test'
import {
  activeListings,
  guideKind,
  placementState,
  validDay,
  validDestination,
} from '../src/lib/guide-listings'
import type { GuideProvider } from '../src/payload-types'
import { arrivalSeed } from '../src/data/arrival-guide-seed'

const placement: GuideProvider = {
  id: 1,
  guide: 20,
  name: 'Example',
  description: 'Test provider',
  focus: 'Example',
  ask: 'Ask for the price',
  url: 'https://example.org',
  buttonLabel: 'Get a quote',
  placement: 'sponsored',
  startsOn: '2027-03-28',
  endsOn: '2027-03-28',
  position: 1,
  _status: 'published',
  createdAt: '',
  updatedAt: '',
}
const today = new Date('2027-03-28T12:00:00Z')

test('bookings use inclusive Helsinki calendar dates even on a clock change', () => {
  for (const [instant, expected] of [
    ['2027-03-27T21:59:59Z', 'Scheduled'],
    ['2027-03-27T22:00:00Z', 'Sponsored'],
    ['2027-03-28T20:59:59Z', 'Sponsored'],
    ['2027-03-28T21:00:00Z', 'Expired'],
  ])
    assert.equal(placementState(placement, new Date(instant)), expected)
  assert.equal(validDay('2027-02-29'), false)
  assert.equal(validDay('2028-02-29'), true)
})

test('paused, draft, out of range and incomplete bookings never fall back to editorial', () => {
  for (const changes of [
    { paused: true },
    { _status: 'draft' as const },
    { startsOn: null },
    { endsOn: '2027-03-27' },
    { startsOn: '2027-02-30' },
    { endsOn: null },
    { startsOn: '2027-03-29', endsOn: '2027-04-04' },
    { startsOn: '2027-01-01', endsOn: '2027-01-30' },
    { detailsUrl: 'javascript:void(0)' },
  ]) {
    assert.deepEqual(activeListings([{ ...placement, ...changes }], today), [])
  }
})
test('unpaid entries need no booking and respect manual order with alphabetical ties', () => {
  const first = { ...placement, placement: 'editorial' as const, startsOn: null, endsOn: null }
  assert.deepEqual(
    activeListings(
      [first, { ...first, id: 2, name: 'A' }, { ...first, id: 3, position: 2, name: 'B' }],
      today,
    ).map((p) => p.id),
    [2, 1, 3],
  )
})

test('only next steps may be relative and neither destination accepts unsafe URLs', () => {
  assert.ok(validDestination('/housing/#rent', true))
  assert.ok(!validDestination('/housing/'))
  assert.ok(validDestination('https://example.org/page?ref=guide'))
  for (const url of [
    '//example.org',
    '/\\example.org',
    'https://',
    'javascript:alert(1)',
    'https://example.org@bad.com',
    'http://example.org',
  ])
    assert.equal(validDestination(url, true), false)
})
test('both imported guides have three providers with valid links and no commercial assignments', () => {
  assert.deepEqual(
    arrivalSeed.map((row) => guideKind(row.slug)),
    ['move', 'stay'],
  )
  for (const row of arrivalSeed) {
    assert.equal(row.providers.length, 3)
    for (const entry of row.providers) {
      assert.ok(validDestination(entry.url))
      assert.equal('placement' in entry, false)
    }
    assert.ok(row.arrival.links.every((link) => validDestination(link.href, true)))
  }
})

test('the booking summary follows public visibility even with a newer draft', () => {
  const guide = {
    id: 20,
    title: 'Movers',
    slug: 'guide-moving-to-finland-international-movers',
    _status: 'published' as const,
  }
  const rows = [
    placement,
    { ...placement, id: 2, startsOn: '2027-03-29', endsOn: '2027-06-02' },
    { ...placement, id: 3, paused: true },
    { ...placement, id: 4, guide: 17 },
    { ...placement, id: 5, startsOn: '2027-01-03', endsOn: '2027-01-04' },
  ]
  const draft = { ...placement, _status: 'draft' as const, paused: true }
  const report = reviewPlacements([guide], rows, [draft, { ...draft, id: 6 }], today)
  assert.equal(report.active, 1)
  assert.equal(report.scheduled, 1)
  assert.equal(report.ending, 1)
  assert.equal(report.expired, 1)
  assert.equal(report.paused, 1)
  assert.deepEqual(
    report.warnings.map((r) => r.id),
    [4],
  )
  assert.deepEqual(
    report.drafts.map((r) => r.published),
    [true, false],
  )
  assert.deepEqual(
    report.dates.map((r) => r.days),
    [0, 1],
  )
  assert.equal(report.guides[0].sponsored, 1)
  assert.equal(reviewPlacements([{ ...guide, _status: 'draft' }], rows, [], today).active, 0)
})

test('a shared end day flags a placement conflict without suppressing a booking', () => {
  const guide = {
    id: 20,
    title: 'Movers',
    slug: 'guide-moving-to-finland-international-movers',
    _status: 'published' as const,
  }
  const second = { ...placement, id: 2, name: 'Other', endsOn: '2027-04-04' }
  const report = reviewPlacements([guide], [placement, second], [], today)
  assert.equal(report.active, 2)
  assert.equal(report.warnings.length, 1)
  assert.match(report.warnings[0].message, /28-03-2027/)
  for (const patch of [{ paused: true }, { startsOn: '2027-03-29' }, { placement: 'editorial' as const }])
    assert.equal(
      reviewPlacements([guide], [placement, { ...second, ...patch }], [], today).warnings.length,
      0,
    )
})
