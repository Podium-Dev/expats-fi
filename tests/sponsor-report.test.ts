import assert from 'node:assert/strict'
import test from 'node:test'
import { dailyClicks, selectWindow, sponsorWindow } from '../src/lib/sponsor-report'
import type { ActivityRow } from '../src/lib/provider-activity'

test('sponsor windows include the last day, never include future days and reject invalid ranges', () => {
  const today = '2026-03-29'
  const bounds = { start: '2026-03-01', end: today }
  assert.deepEqual(sponsorWindow(bounds.start, '2026-12-31', today), bounds)
  assert.deepEqual(sponsorWindow(today, today, today), { start: today, end: today })
  assert.equal(sponsorWindow('2026-02-29', today, today), null)
  assert.equal(sponsorWindow('2026-03-30', '2026-04-04', today), null)
  assert.equal(sponsorWindow(today, bounds.start, today), null)
  assert.deepEqual(selectWindow(bounds, undefined, undefined), bounds)
  assert.deepEqual(selectWindow(bounds, today, today), { start: today, end: today })
  for (const [a, b] of [
    ['2026-02-28', today],
    [today, '2026-03-30'],
    [today, undefined],
    ['not-a-date', today],
    [[today], today],
    [today, bounds.start],
  ])
    assert.equal(selectWindow(bounds, a, b), null)
})
test('sponsor reports exclude other guides, providers, editorial attribution and days outside the selection', () => {
  const row: ActivityRow = {
    day: '2026-12-24',
    providerId: 1,
    guideId: 2,
    title: 'Movers',
    name: 'Example',
    placement: 'sponsored',
    action: 'button',
    clicks: 3,
  }
  const period = { start: row.day, end: '2026-12-25' }
  assert.deepEqual(dailyClicks([], 1, 2, period), { button: 0, details: 0, total: 0, days: [] })
  const data = dailyClicks(
    [
      { ...row, day: period.end },
      row,
      { ...row, action: 'details', clicks: 2 },
      { ...row, providerId: 2 },
      { ...row, guideId: 4 },
      { ...row, placement: 'editorial' },
      { ...row, day: '2026-12-23' },
      { ...row, day: '2026-12-26' },
    ],
    1,
    2,
    period,
  )
  assert.deepEqual(data, {
    button: 6,
    details: 2,
    total: 8,
    days: [
      { day: period.start, button: 3, details: 2 },
      { day: period.end, button: 3, details: 0 },
    ],
  })
})
