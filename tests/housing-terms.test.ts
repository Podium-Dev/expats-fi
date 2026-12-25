import test from 'node:test'
import assert from 'node:assert/strict'
import { housingTerms } from '../src/lib/housing-terms'
import { shortcutFor } from '../src/lib/discovery'

test('kk can mean a kitchenette and a month in the same advert', () => {
  const rows = housingTerms('2H+KK+kph. Rent 900 €/kk. Vakuus 2 kk. Vuokratakuu.')
  assert.deepEqual(
    rows.map((row) => row.term),
    ['h · huone', 'kk · keittokomero', 'kph · kylpyhuone', 'kk · kuukausi', 'vakuus · vuokratakuu'],
  )
  assert.match(housingTerms('kk')[0].meaning, /kitchenette.*month/)
  assert.equal(housingTerms('2 h, kk, kph, vh, et, s').length, 6)
})

test('multi-word terms, diacritics and aliases are matched without exposing arbitrary input', () => {
  assert.deepEqual(
    housingTerms('velaton  hinta 175000 € myyntihinta 150000 €').map((t) => t.term),
    ['velaton hinta', 'myyntihinta'],
  )
  assert.equal(housingTerms('hinta').length, 0)
  assert.equal(housingTerms('keittiö KEITTIÖ k'.normalize('NFD')).length, 1)
  assert.equal(housingTerms('Aino Example 1234567 Helsinki').length, 0)
  assert.equal(housingTerms(' '.repeat(800) + 'vuokra').length, 0)
  assert.equal(housingTerms('kaksio, vapautuu 1.5., parveke').length, 3)
})

test('housing and departure shortcuts respect publication state', () => {
  for (const query of [
    '2h+kk',
    'Finnish rental abbreviations',
    'velaton hinta',
    'moving out of Finland',
    'leaving Finland checklist',
  ]) {
    assert.ok(
      shortcutFor(query)?.[2].includes(
        query.startsWith('moving') || query.startsWith('leaving') ? 'leaving-finland' : 'real-estate-terms',
      ),
      query,
    )
    assert.equal(shortcutFor(query, new Set()), undefined)
  }
  assert.equal(shortcutFor('moving out of my apartment'), undefined)
})
