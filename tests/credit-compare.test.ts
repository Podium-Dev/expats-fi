import { strict as assert } from 'node:assert'
import test from 'node:test'
import { creditPrice, euroCents, repayment, sampleOffers } from '../src/lib/credit-compare'
import { borrowingGuide, disputeGuide, insuranceGuide } from '../src/data/financial-guides'
import { originalGuides } from '../src/data/original-guides'
import { shortcutFor } from '../src/lib/discovery'
import { checklistTitles } from '../src/lib/article-checklists'

test('credit amounts accept Finnish and English decimals without guessing ambiguous formats', () => {
  for (const raw of ['1 000,5', '1\u00a0000,50', '1\u202f000.50', '1000.5', ' 1000,50 ']) {
    assert.equal(euroCents(raw), 100050)
  }
  assert.equal(euroCents('0'), 0)
  assert.equal(euroCents('0.01'), 1)
  for (const raw of [
    '0.0001',
    '1,000',
    '1.000,00',
    '-5',
    'NaN',
    'Infinity',
    '1e3',
    '1 23',
    '123456789012',
    '1.',
    '',
    ' ',
  ]) {
    assert.equal(euroCents(raw), null)
  }
})

test('fixed monthly repayment totals include any extra fees exactly once', () => {
  const a = repayment(100000, sampleOffers[0])
  const b = repayment(100000, sampleOffers[1])
  assert.deepEqual(a, { total: 110000, cost: 10000 })
  assert.deepEqual(b, { total: 115200, cost: 15200 })
  assert.equal(creditPrice(5200), '€52.00')
  assert.match(borrowingGuide.html, /€52 more/)
  assert.deepEqual(repayment(10000, { months: '3', payment: '33,33', fees: '0.01' }), {
    total: 10000,
    cost: 0,
  })
  assert.deepEqual(repayment(10000, { months: '10', payment: '10', fees: '0' }), { total: 10000, cost: 0 })
})

test('missing, negative and implausible inputs stop the comparison', () => {
  for (const overrides of [
    { months: '0' },
    { months: '2.5' },
    { months: '601' },
    { months: '1.0' },
    { payment: '-1' },
    { payment: '0' },
    { payment: '' },
    { fees: '' },
    { fees: '-2' },
    { payment: '10' },
  ]) {
    assert.ok('error' in repayment(100000, { ...sampleOffers[0], ...overrides }))
  }
})

test('finance shortcuts respect publishing status and guide checklists', () => {
  for (const [guide, q] of [
    [borrowingGuide, 'loan calculator'],
    [disputeGuide, 'bank dispute'],
    [insuranceGuide, 'kotivakuutus'],
  ] as const) {
    assert.equal(originalGuides.find((g) => g.slug === guide.slug)?.title, guide.originalTitle)
    assert.ok(checklistTitles[guide.slug])
    assert.equal(shortcutFor(q, new Set()), undefined)
    assert.equal(shortcutFor(q, new Set([guide.slug]))?.[2].split('#')[0], '/resources/' + guide.slug + '/')
  }
})
