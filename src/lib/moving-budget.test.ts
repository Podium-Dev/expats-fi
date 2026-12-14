import test from 'node:test'
import assert from 'node:assert/strict'
import { budgetInputs, movingBudget } from './moving-budget'

test('the published example separates cash tied up from spending', () => {
  assert.deepEqual(movingBudget(budgetInputs(true)), { spending: 195000, deposit: 90000, reserve: 25000, total: 310000 })
  assert.equal(movingBudget({ ...budgetInputs(true), payments: '2', weeks: '6' })?.total, 416000)
})

test('accepts Finnish decimals and zero-cost moves without rounding drift', () => {
  assert.equal(movingBudget(budgetInputs(false))?.total, 0)
  assert.equal(movingBudget({ ...budgetInputs(false), food: '10,01', weeks: '3', deposit: '0.20' })?.total, 3023)
})

test('incomplete or invalid amounts must not display a misleading total', () => {
  for (const value of ['', 'NaN', '-1', '1e3', '1,000', '0.001']) {
    assert.equal(movingBudget({ ...budgetInputs(true), deposit: value }), null)
  }
  assert.equal(movingBudget({ ...budgetInputs(true), payments: '1.5' }), null)
})
