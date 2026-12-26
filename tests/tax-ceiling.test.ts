import assert from 'node:assert/strict'
import test from 'node:test'
import { exampleWages, wageEstimate } from '../src/lib/tax-ceiling'

test('turns the same full-year amounts in the tax card example into a 700 euro gap', () => {
  assert.deepEqual(wageEstimate(exampleWages), {
    projected: 3670000,
    difference: 70000,
    received: 2100000,
    ceiling: 3600000,
  })
  assert.equal(wageEstimate({ ...exampleWages, other: '2 000,00' })?.difference, 0)
  assert.equal(wageEstimate({ ...exampleWages, other: '1999.99' })?.difference, -1)
  assert.equal(wageEstimate({ ...exampleWages, other: '2 000,01' })?.difference, 1)
  assert.equal(wageEstimate({ ...exampleWages, remaining: '0', other: '0' })?.difference, -1500000)
})

test('incomplete entries and misread separators cannot produce an income estimate', () => {
  for (const key of Object.keys(exampleWages)) {
    for (const value of ['', '15 00', '001,999', '-1', '1e9', 'abc', 'NaN']) {
      assert.equal(wageEstimate({ ...exampleWages, [key]: value }), null)
    }
  }
})
