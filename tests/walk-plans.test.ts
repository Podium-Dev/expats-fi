import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { walkDetails, walkPath, walkPlans, walksPath } from '../src/data/walk-plans'
import { hikeGuides, hikeHslUrl } from '../src/data/hikes'

test('route pages have distinct canonical paths, map entries and working onward references', () => {
  const paths = new Set(walkPlans.map(plan => walkPath(plan.slug)))
  assert.equal(paths.size, walkPlans.length)
  for (const plan of walkPlans) {
    assert.match(plan.slug, /^[a-z0-9-]+$/)
    assert.equal(walkPath(plan.slug), walksPath + plan.slug + '/')
    assert.equal(hikeGuides.filter(item => item.slug === plan.slug).length, 1)
    const details = walkDetails(plan.slug)
    assert.ok(details?.hike.image)
    assert.ok(existsSync('public' + details.hike.image.src))
    assert.equal(new URL(hikeHslUrl(details.hike)).hostname, 'reittiopas.hsl.fi')
    assert.notEqual(plan.alternative, plan.slug)
    assert.ok(walkDetails(plan.alternative))
    assert.ok(plan.sources.length)
    for (const [, url] of plan.sources) assert.equal(new URL(url).protocol, 'https:')
  }
  assert.equal(walkDetails('not-a-walk'), undefined)
})
