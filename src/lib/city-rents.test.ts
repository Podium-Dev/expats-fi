import test from 'node:test'
import assert from 'node:assert/strict'
import { compareRents } from './city-rents'
import { monthlyInputs } from './moving-budget'

test('city comparisons replace only rent and leave the household budget intact', () => {
  const input = monthlyInputs(true)
  assert.deepEqual(compareRents(input, 2).map(row => row.result?.spending), [170000, 164500, 153000, 147000, 141500])
  assert.equal(input.rent, '900')
  assert.equal(compareRents(monthlyInputs(false), 1)[0].result?.spending, 73000)
  assert.equal(compareRents({ ...monthlyInputs(false), food: '23,50' }, 3)[4].result?.spending, 87250)
  assert.equal(compareRents({ ...input, food: '' }, 2)[1].result, null)
})
