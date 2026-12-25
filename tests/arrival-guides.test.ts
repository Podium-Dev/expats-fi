import { annualFees, blankFees } from '../src/lib/accounting-offers'
import assert from 'node:assert/strict'
import test from 'node:test'
import { calculateOffer, sampleOffers, departure } from '../src/lib/arrival-quotes'
import { shortcutFor } from '../src/lib/discovery'
import { originalGuides } from '../src/data/original-guides'

test('arrival searches resolve to the right task before incidental matches', () => {
  for (const [phrase, target] of Object.entries({
    bookkeeping: 'entrepreneurship-accountancy',
    accountants: 'english-speaking-accountants-finland',
    accountant: 'english-speaking-accountants-finland',
    'English speaking accountant Helsinki': 'english-speaking-accountants-finland',
    'SIM card': 'media-telephone',
    'prepaid sim': 'media-telephone',
    'moving company': 'international-movers',
    'moving companies': 'international-movers',
    'international movers': 'international-movers',
    'English schools': 'schooling-in-helsinki',
    'international school Helsinki': 'schooling-in-helsinki',
    'bank account': 'finance-account',
    electricity: 'housing-and-utilities',
    lawyer: 'entrepreneurship-lawyers',
    'furnished apartments Helsinki': 'furnished-apartments-in-finland',
    YKI: '#yki',
    'emergency housing': '#housing-trouble',
  }))
    assert.ok(shortcutFor(phrase)?.[2].includes(target), phrase)
})
test('cost excludes the refundable deposit, cash required includes it once', () => {
  const [nightly, total] = sampleOffers('stay')
  assert.deepEqual(calculateOffer(nightly, 'stay', 30), {
    cost: 183000,
    upFront: 85000,
    balance: 133000,
    held: 35000,
  })
  assert.equal(calculateOffer(total, 'stay', 30)?.cost, 189000)
  assert.equal(calculateOffer({ ...nightly, rate: '1,55', advance: '0' }, 'stay', 10)?.cost, 10550)
  assert.equal(calculateOffer({ ...nightly, advance: '2000' }, 'stay', 30), null)
  for (const nights of [0, -5, 1.1, 366, NaN]) assert.equal(calculateOffer(nightly, 'stay', nights), null)
})
test('a calendar month can differ from 30 nights and daylight saving does not shift dates', () => {
  assert.equal(departure('2027-02-01', 30), '3 March 2027')
  assert.equal(departure('2027-03-27', 2), '29 March 2027')
  assert.equal(departure('', 30), '')
})
test('moving quote totals use cents and exclude incomplete offers', () => {
  const [row] = sampleOffers('move')
  assert.equal(calculateOffer(row, 'move', 0)?.cost, 175000)
  assert.equal(calculateOffer({ ...row, rate: '99.90', extras: '0.10', final: '0' }, 'move', 0)?.cost, 10000)
  for (const value of ['', '-1', '1.999', '1e3', '1.a'])
    assert.equal(calculateOffer({ ...row, final: value }, 'move', 0), null)
})
test('fresh guide seeds link to the current source for each task', () => {
  for (const [slug, part] of [
    ['registration', 'dvv.fi/en/foreigner-registration'],
    ['international-movers', 'tulli.fi/en/individuals/moving'],
    ['student-housing-in-finland', 'studyinfinland.fi/life-in-finland/accommodation'],
    ['entrepreneurship-accountancy', 'accounting-financial-year-tax-period'],
  ]) {
    assert.ok(originalGuides.find((g) => g.slug.endsWith('-' + slug))?.html.includes(part), slug)
  }
})

test('annual accounting quotes distinguish monthly, annual and one-off charges', () => {
  assert.equal(annualFees(blankFees()), null)
  assert.deepEqual(annualFees({ monthly: '85', extras: '20', annual: '350', setup: '120' }), {
    first: 173000,
    recurring: 161000,
  })
  assert.deepEqual(annualFees({ monthly: '135,50', extras: '0', annual: '0', setup: '0' }), {
    first: 162600,
    recurring: 162600,
  })
  assert.equal(annualFees({ monthly: '135', extras: '0', annual: '', setup: '0' }), null)
  assert.equal(annualFees({ monthly: '135', extras: '-20', annual: '0', setup: '0' }), null)
})
