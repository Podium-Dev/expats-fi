import { englishPlanner } from '../src/migrations/20261226_145100_english_journey_planner'
import type { Article } from '../src/payload-types'
import { strict as assert } from 'node:assert'
import test from 'node:test'
import {
  airportNotes,
  airportRoutes,
  landlordNote,
  internetOptions,
  type AirportRoute,
  type InternetOption,
} from '../src/lib/arrival-notes'
import { transportGuide, broadbandGuide } from '../src/data/airport-and-broadband'
import { originalGuides } from '../src/data/original-guides'
import { checklistTitles } from '../src/lib/article-checklists'

test('airport notes distinguish local zones, child tickets and onward rail connections', () => {
  for (const route of Object.keys(airportRoutes) as AirportRoute[]) {
    for (const band of ['none', 'small', 'school', 'both'] as const) {
      for (const late of [false, true]) {
        const result = airportNotes(route, band, late).join(' ')
        assert.equal(result.includes('ABC'), route === 'helsinki')
        assert.equal(result.includes('under 7'), band === 'small' || band === 'both')
        assert.equal(result.includes('adult ticket'), band === 'school' || band === 'both')
        assert.equal(result.includes('midnight'), late)
        assert.equal(result.includes('VR'), route === 'onward')
        assert.equal(result.includes('fares and seats on the VR'), route === 'onward' && band !== 'none')
      }
    }
  }
})
test('all landlord drafts are complete, distinct and change language without keeping stale answers', () => {
  const messages = new Set<string>()
  for (const plan of Object.keys(internetOptions) as InternetOption[]) {
    for (const fi of [true, false]) {
      for (const moving of [false, true]) {
        const draft = landlordNote(plan, moving, fi)
        assert.equal(draft.includes('socket'), !fi)
        assert.equal(draft.includes('pistoketta'), fi)
        assert.equal(draft.includes('muuttopäivää'), moving && fi)
        assert.equal(draft.includes('before I move in'), moving && !fi)
        assert.equal(draft.includes('sisältyvän'), plan === 'included' && fi)
        assert.doesNotMatch(draft, /undefined|null|\[address\]/)
        messages.add(draft)
      }
    }
  }
  assert.equal(messages.size, 12)
})
test('replacement copy targets known articles and retains a printable handover', () => {
  for (const guide of [transportGuide, broadbandGuide]) {
    const seed = originalGuides.find((g) => g.slug === guide.slug)
    assert.equal(seed?.title, guide.originalTitle)
    assert.ok(checklistTitles[guide.slug])
    assert.ok(guide.html.includes('<li><strong>'))
    assert.ok((guide.html.match(/<a href="https:\/\//g) || []).length >= 4)
    assert.doesNotMatch(guide.html, /\b(2026|2027)\b|\d+\.\d+ €/i)
  }
})

test('the English HSL route is applied only to the old published airport link', () => {
  const old = 'https://reittiopas.hsl.fi/?locale=en'
  const content = {
    root: {
      type: 'root',
      children: [
        { type: 'link', fields: { url: old } },
        { type: 'link', fields: { url: old + '&custom' } },
        { type: 'text', text: old },
      ],
    },
  } as unknown as Article['content']
  const article = { slug: transportGuide.slug, content, _status: 'published' as const }
  const changed = englishPlanner(article)
  assert.ok(changed)
  assert.deepEqual(changed.root.children[0], { type: 'link', fields: { url: 'https://www.hsl.fi/en' } })
  assert.deepEqual(changed.root.children.slice(1), content.root.children.slice(1))
  assert.deepEqual(content.root.children[0], { type: 'link', fields: { url: old } })
  assert.equal(englishPlanner({ ...article, content: changed }), undefined)
  assert.equal(englishPlanner({ ...article, _status: 'draft' }), undefined)
  assert.equal(englishPlanner({ ...article, slug: 'something-else' }), undefined)
  assert.ok(transportGuide.html.includes('href="https://www.hsl.fi/en"'))
})
