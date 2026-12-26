import test from 'node:test'
import assert from 'node:assert/strict'
import { vatAmount } from '../src/lib/vat-amount'

test('reproduces Vero’s example from both ends of a VAT-inclusive price', () => {
  const expected = { net: 11800, vat: 3009, gross: 14809 }
  assert.deepEqual(vatAmount('148,09', '25.5', 'gross'), expected)
  assert.deepEqual(vatAmount('118', '25,5', 'net'), expected)
  assert.deepEqual(vatAmount('113.50', '13,50', 'gross'), { net: 10000, vat: 1350, gross: 11350 })
  assert.deepEqual(vatAmount('1 235,44', '0', 'net'), { net: 123544, vat: 0, gross: 123544 })
  assert.equal(vatAmount('0.10', '25', 'net')?.vat, 3)
})
test('blank, negative and ambiguous numbers never show a valid-looking VAT result', () => {
  for (const bad of ['', '-1', '1,000', '4.000', '1.2,3', '3e10', '21%', 'Infinity', 'NaN']) {
    assert.equal(vatAmount(bad, '10', 'gross'), null)
    assert.equal(vatAmount('30', bad, 'net'), null)
  }
  for (const rate of ['100.01', '300', '1 000']) assert.equal(vatAmount('1', rate, 'net'), null)
})
test('VAT amounts balance to the cent for small receipts and business quotes', () => {
  for (const rate of ['0', '10', '13.5', '25.5', '100']) {
    for (let i = 0; i < 2000; i++) {
      const amt = (i / 100).toFixed(2)
      const gross = vatAmount(amt, rate, 'gross')!
      assert.equal(gross.net + gross.vat, i)
      const net = vatAmount(amt, rate, 'net')!
      assert.equal(net.gross - net.vat, i)
      assert.equal(vatAmount((net.gross / 100).toFixed(2), rate, 'gross')?.net, i)
    }
  }
})
