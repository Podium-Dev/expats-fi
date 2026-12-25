import { test } from 'node:test'
import assert from 'node:assert/strict'
import { previewDay, previewListings } from '../src/lib/placement-preview'
import type { GuideProvider } from '../src/payload-types'

const row = {
  id: 1,
  guide: 28,
  name: 'Company',
  position: 2,
  focus: 'Flats',
  description: 'Serviced flats',
  buttonLabel: 'Visit',
  ask: 'Who supplies linen?',
  url: 'https://example.invalid/',
  _status: 'draft',
  placement: 'sponsored',
  startsOn: '2027-01-03',
  endsOn: '2027-01-31',
} as GuideProvider
const previous = { ...row, _status: 'published' as const, placement: 'editorial' as const, name: 'Old name' }
test('preview defaults to the first upcoming day and accepts inclusive dates', () => {
  assert.equal(previewDay(row, '2026-12-29', undefined), row.startsOn)
  assert.equal(previewDay(row, '2027-01-04', '2027-02-29'), '2027-01-04')
  for (const day of ['2027-01-03', '2027-01-31']) {
    const result = previewListings(row, [previous], day)
    assert.ok(result.visible)
    assert.deepEqual(
      result.cards.map((c) => c.name),
      [row.name],
    )
  }
  for (const day of ['2027-01-02', '2027-02-01']) {
    const result = previewListings(row, [previous], day)
    assert.equal(result.visible, false)
    assert.equal(result.cards.length, 0)
  }
  assert.equal(row._status, 'draft')
})
test('preview compares only published peers on the same guide and warns on shared placement', () => {
  const published = { ...row, id: 2, _status: 'published' as const, position: 1 }
  const result = previewListings(
    row,
    [previous, published, { ...row, id: 3 }, { ...published, id: 4, guide: 20 }],
    '2027-01-27',
  )
  assert.deepEqual(
    result.cards.map((c) => c.id),
    [2, 1],
  )
  assert.equal(result.warnings.length, 2)
})
test('incomplete drafts, pauses and malformed links stay out of the preview', () => {
  for (const patch of [
    { focus: ' ' },
    { paused: true },
    { url: 'http://example.invalid' },
    { detailsUrl: '//example.invalid' },
    { position: 0 },
    { endsOn: '2027-01-02' },
  ]) {
    const result = previewListings({ ...row, ...patch }, [previous], '2027-01-06')
    assert.equal(result.visible, false)
    assert.ok(result.reasons.length)
  }
})
