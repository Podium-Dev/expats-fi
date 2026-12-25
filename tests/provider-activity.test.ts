import test from 'node:test'
import assert from 'node:assert/strict'
import {
  activityCsv,
  activitySummary,
  parseProviderClick,
  reportingDays,
  type ActivityRow,
} from '../src/lib/provider-activity'
import { guideSlugs } from '../src/lib/guide-listings'

const click = { providerId: 1, guide: guideSlugs.move, placement: 'sponsored', action: 'details' }
test('only the four public provider event properties are accepted', () => {
  assert.deepEqual(parseProviderClick(click), click)
  for (const data of [
    null,
    1,
    [],
    { ...click, email: 'test' },
    { ...click, placement: 'other' },
    { ...click, action: 'booking' },
    { ...click, guide: 'random' },
    { ...click, providerId: -7 },
    { ...click, providerId: 0.5 },
  ])
    assert.equal(parseProviderClick(data), null)
})
test('reports cover inclusive calendar days across Finland midnight', () => {
  assert.deepEqual(reportingDays(30, new Date('2027-01-01T22:00:00Z')), {
    start: '2026-12-04',
    today: '2027-01-02',
  })
  assert.deepEqual(reportingDays(90, new Date('2027-03-31T12:00:00Z')), {
    start: '2027-01-01',
    today: '2027-03-31',
  })
})
const row: ActivityRow = {
  providerId: 1,
  guideId: 2,
  name: 'A',
  title: 'Moving',
  day: '2026-12-25',
  action: 'button',
  clicks: 2,
  placement: 'sponsored',
}
test('changing placement cannot reattribute historical clicks', () => {
  const summary = activitySummary([
    row,
    { ...row, day: '2026-12-24', clicks: 3 },
    { ...row, action: 'details', clicks: 1 },
    { ...row, placement: 'editorial', clicks: 6 },
  ])
  assert.deepEqual(
    summary.map((r) => [r.placement, r.button, r.details]),
    [
      ['editorial', 6, 0],
      ['sponsored', 5, 1],
    ],
  )
})
test('CSV quotes fields and treats spreadsheet formulas as text', () => {
  const csv = activityCsv([{ ...row, name: '=1+1', title: 'A, "B"\nC' }])
  assert.ok(csv.includes('"\'=1+1"'))
  assert.ok(csv.includes('"A, ""B"" C"'))
  assert.equal(csv.trim().split('\r\n').length, 2)
})
