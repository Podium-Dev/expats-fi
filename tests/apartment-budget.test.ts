import assert from 'node:assert/strict'
import test from 'node:test'
import { apartmentExample, apartmentBudget } from '../src/lib/apartment-budget'

test('apartment budget applies transfer tax to the debt-free price without double-counting the loan', () => {
  assert.deepEqual(apartmentBudget(apartmentExample), {
    debtFree: 20000000,
    tax: 300000,
    cash: 3380000,
    now: 121700,
    later: 138500,
  })
  const cash = {
    ...apartmentExample,
    loan: '0',
    payment: '0',
    share: '0',
    financing: '0',
    future: '0',
    fees: '0',
  }
  assert.deepEqual(apartmentBudget(cash), {
    debtFree: 16500000,
    tax: 247500,
    cash: 16747500,
    now: 33000,
    later: 33000,
  })
  assert.equal(apartmentBudget({ ...cash, sale: '123 456,78' }).tax, 185185)
})
test('missing figures never silently become zero and conflicting figures prompt a correction', () => {
  for (const key of Object.keys(apartmentExample))
    assert.ok(apartmentBudget({ ...apartmentExample, [key]: '' }).error)
  for (const mod of [
    { fees: '3,000' },
    { loan: '165001' },
    { share: '0' },
    { sale: '0' },
    { maintenance: '-100' },
  ])
    assert.ok(apartmentBudget({ ...apartmentExample, ...mod }).error)
})
