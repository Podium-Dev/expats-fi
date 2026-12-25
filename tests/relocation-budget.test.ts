import assert from 'node:assert/strict'
import test from 'node:test'
import { relocationBalance } from '../src/lib/relocation-budget'
import { guideKind } from '../src/lib/guide-listings'
import { shortcutFor } from '../src/lib/discovery'

const move = { eligible: '1450,05', cap: '1200', other: '180', held: '700' }
test('the relocation guide is searchable and available to the provider editor', () => {
  const path = shortcutFor('relocation services')
  assert.match(JSON.stringify(path), /guide-moving-to-finland-relocation-services/)
  assert.equal(guideKind('guide-moving-to-finland-relocation-services'), 'relocation')
})
test('relocation spending separates personal costs, reimbursed amounts and money held', () => {
  assert.deepEqual(relocationBalance(move), { advance: 233005, refund: 120000, held: 70000, cost: 43005 })
  assert.deepEqual(relocationBalance({ ...move, cap: '2000' }), {
    advance: 233005,
    refund: 145005,
    held: 70000,
    cost: 18000,
  })
  assert.deepEqual(relocationBalance({ ...move, eligible: '0', held: '0' }), {
    advance: 18000,
    refund: 0,
    held: 0,
    cost: 18000,
  })
})
test('relocation tools distinguish confirmed zeroes from missing or malformed figures', () => {
  for (const key of Object.keys(move))
    for (const value of ['', '-1', '1,234', '1e3', '1 000']) {
      assert.equal(relocationBalance({ ...move, [key]: value }), null)
    }
  assert.equal(relocationBalance({ ...move, cap: '0' })?.refund, 0)
})
