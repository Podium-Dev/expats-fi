import test from 'node:test'
import assert from 'node:assert/strict'
import { relatedGuides } from '../src/lib/related-guides'

const base = 'guide-housing-furnished-apartments-in-finland'
const company = 'guide-housing-corporate-accommodation-in-finland'
const crew = 'guide-housing-project-accommodation-in-finland'
const published = ['older', base, 'newer', crew, company].map((slug) => ({ slug }))
test('first stay, employer and project accommodation can be reached directly from one another', () => {
  assert.deepEqual(
    relatedGuides(base, published, []).map((r) => r.slug),
    [company, crew, 'newer'],
  )
  assert.deepEqual(
    relatedGuides(crew, published, [{ href: '/resources/' + base + '/#compare' }]).map((r) => r.slug),
    [company, 'older', 'newer'],
  )
})
test('unpublished, renamed and already linked articles are omitted without empty slots or duplicates', () => {
  const remaining = published.filter((a) => a.slug !== company)
  assert.deepEqual(
    relatedGuides(base, remaining, [{ href: '/resources/newer?source=next' }]).map((r) => r.slug),
    [crew, 'older'],
  )
  assert.deepEqual(relatedGuides('other', remaining, []), remaining.slice(0, 3))
  assert.deepEqual(relatedGuides(base, [{ slug: base }], []), [])
})
