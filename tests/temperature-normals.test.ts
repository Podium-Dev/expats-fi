import { strict as assert } from 'node:assert'
import test from 'node:test'
import temperatures from '../src/data/temperature-normals.json'

test('FMI station comparisons have twelve numeric months, starting in January', () => {
  assert.equal(Object.keys(temperatures).length, 15)
  for (const row of Object.values(temperatures)) {
    assert.equal(row.length, 12)
    assert.ok(row.every(Number.isFinite))
  }
  assert.equal(temperatures['Helsinki Kaisaniemi'][0], -3.1)
  assert.equal(temperatures['Helsinki Kaisaniemi'][6], 18.1)
  assert.equal(temperatures['Sodankylä Tähtelä'][0], -12.5)
})
