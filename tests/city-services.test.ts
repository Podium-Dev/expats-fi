import { strict as assert } from 'node:assert'
import test from 'node:test'
import { cities } from '../src/data/cities'
import { publicHealthcare } from '../src/data/public-healthcare'
import { checklistTitles } from '../src/lib/article-checklists'
import { originalGuides } from '../src/data/original-guides'

test('all city services have official links and a matching public health directory', () => {
  assert.equal(new Set(cities.map((city) => city.slug)).size, 6)
  assert.equal(new Set(cities.map((city) => city.station)).size, 6)
  for (const city of cities) {
    for (const link of [city.url, city.station, city.transport, city.card, city.recycling]) {
      assert.equal(new URL(link).protocol, 'https:')
    }
    assert.ok(publicHealthcare.html.includes(`href="${city.station}">${city.name}</a>`))
  }
})

test('the routine call sheet follows emergency instructions and has no personal data fields', () => {
  const { slug, originalTitle, html } = publicHealthcare
  assert.equal(originalGuides.find((guide) => guide.slug === slug)?.title, originalTitle)
  assert.ok(checklistTitles[slug])
  assert.match(html, /emergency, call 112[\s\S]*116117[\s\S]*Åland[\s\S]*<ul>/)
  assert.match(html, /www\.kela\.fi\/medical-care-entitlement-finland/)
  assert.doesNotMatch(html, /<(input|form|textarea)\b/)
})
