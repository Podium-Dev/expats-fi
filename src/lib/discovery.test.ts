import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeSearch, relevance, shortcutFor } from './discovery'
import { inWindow } from './events'
import { sourceFor } from './guide-review'
test('task phrases resolve to relevant destinations', () => {
  for (const [query, target] of Object.entries({
    tax: 'living-in-finland-tax',
    'tax card': 'living-in-finland-tax',
    'how do I get a tax card': 'living-in-finland-tax',
    daycare: 'daycare-and-preschool',
    'day care': 'daycare-and-preschool',
    doctor: 'public-healthcare',
    'residence permit': 'Immigration',
    DVV: 'registration',
    jobs: 'Work',
    verokortti: 'living-in-finland-tax',
    'kela card': 'first-90-days',
    school: 'schooling-in-helsinki',
    'English speaking dentist': 'teeth-cleaning',
    'what to do this weekend': 'when=weekend',
    'rental deposit': 'lease-deposit',
    emergency: 'help',
    'driving licence': 'living-in-finland-driving',
    'driving license': 'living-in-finland-driving',
  })) {
    assert.ok(shortcutFor(query)?.[2].includes(target), query)
  }
  for (const q of ['bank account', 'open a bank account'])
    assert.ok(relevance(q, 'Opening a bank account in Finland', '') > 0)
})
test('match whole words and prefer title matches', () => {
  assert.equal(relevance('tax', 'Public transport', 'Buses and taxis'), 0)
  assert.ok(relevance('tax', 'Tax card', '') > relevance('tax', 'Guide', 'Tax card'))
  assert.equal(normalizeSearch('Hämeenlinna'), normalizeSearch('Hameenlinna'))
  assert.equal(shortcutFor(' '), undefined)
})
test('weekend filters include ongoing events and respect Helsinki midnight', () => {
  const sunday = new Date('2026-12-12T22:30:00Z')
  assert.equal(inWindow('2026-12-10', '2026-12-12', 'weekend', sunday), false)
  assert.equal(inWindow('2026-12-10', '2026-12-13', 'today', sunday), true)
  assert.equal(inWindow('2026-12-13', '2026-12-15', 'weekend', sunday), true)
  assert.equal(inWindow('2026-12-14', '2026-12-18', 'weekend', sunday), false)
})
test('external actions stay specific to the guide', () => {
  assert.ok(sourceFor('guide-living-in-finland-tax')?.[2].includes('vero.fi'))
  assert.equal(sourceFor('unrelated'), undefined)
})

test('task synonyms preserve meaning, qualification and publication state', () => {
  const cases = [
    ['sähkösopimus', 'housing-and-utilities'],
    ['student apartment Helsinki', 'student-housing'],
    ['serviced apartments', 'furnished-apartments'],
    ['compare accountants', 'english-speaking-accountants'],
    ['toiminimi accountant', 'english-speaking-accountants'],
    ['driving licence exchange', 'living-in-finland-driving'],
    ['phone number without bank ID', 'media-telephone'],
    ['removals from Ireland to Finland', 'international-movers'],
    ['family lawyer', 'entrepreneurship-lawyers'],
    ['Finnish flour', 'flour-power'],
    ['compare quotes', '/compare/'],
    ['sponsored listings', '/partners/'],
  ]
  for (const [phrase, part] of cases) assert.ok(shortcutFor(phrase)?.[2].includes(part), phrase)
  for (const phrase of [
    'phone repair',
    'school jobs',
    'food allergy',
    'bank fraud',
    'sponsorship visa',
    'Facebook accountant course',
    'electrical engineer',
  ]) {
    assert.equal(shortcutFor(phrase), undefined, phrase)
  }
  assert.equal(shortcutFor('international movers', new Set()), undefined)
  assert.equal(shortcutFor('legal aid', new Set()), undefined)
  assert.equal(
    shortcutFor('tax card', new Set(['guide-living-in-finland-tax']))?.[2],
    '/resources/guide-living-in-finland-tax/',
  )
  assert.equal(shortcutFor('compare providers', new Set())?.[2], '/compare/')
})
