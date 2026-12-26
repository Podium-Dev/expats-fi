import assert from 'node:assert/strict'
import test from 'node:test'
import * as businessGuides from '../src/data/running-a-business'
import * as shopGuides from '../src/data/shopping-in-finland'
import * as jobGuides from '../src/data/searching-for-work'
import * as housingGuides from '../src/data/housing-and-residence'
import * as arrivals from '../src/data/settling-in-finland'
import { originalGuides } from '../src/data/original-guides'
import { retiredArticleDestination } from '../src/lib/article-lifecycle'
import { articleSeoTitle } from '../src/lib/article-journeys'
import { checklistTitles } from '../src/lib/article-checklists'

test('updated guides leave titles, structured checklists and primary references in Payload', () => {
  const sources = [
    ...Object.values(arrivals),
    ...Object.values(housingGuides),
    ...Object.values(jobGuides),
    ...Object.values(shopGuides),
    ...Object.values(businessGuides),
  ]
  assert.equal(new Set(sources.map(({ slug }) => slug)).size, sources.length)
  for (const { slug, html, originalTitle } of sources) {
    assert.equal(originalGuides.find((g) => g.slug === slug)?.title, originalTitle, slug)
    assert.equal(articleSeoTitle(slug, 'Future revision'), 'Future revision', slug)
    assert.equal(retiredArticleDestination(slug), undefined, slug)
    assert.ok(checklistTitles[slug], slug)
    assert.equal(html.match(/<ul>/g)?.length, 1, slug)
    assert.ok((html.match(/<li><strong>[^<]+<\/strong> [^<]+<\/li>/g)?.length ?? 0) >= 4, slug)
    assert.ok(new Set([...html.matchAll(/<a href="(https:\/\/[^"]+)"/g)].map((m) => m[1])).size >= 2, slug)
    assert.doesNotMatch(html, /undefined|localhost|example\.org|javascript:|<script/i)
  }
})
test('new arrivals can tell the four official tasks apart', () => {
  assert.match(arrivals.addressGuide.html, /within a week/)
  assert.match(arrivals.registrationGuide.html, /Onko minulle merkitty kotikunta/)
  assert.match(arrivals.kelaGuide.html, /Y 77e/)
  assert.match(arrivals.workPermitGuide.html, /within three months of entering Finland/)
})

test('citizenship instructions distinguish entry into force from the first affected submissions', () => {
  const text = housingGuides.citizenship.html
  assert.ok(text.includes('1 January 2027') && text.includes('on or after 1 March 2027'))
  assert.match(text, /18 to 64/)
  assert.match(text, /Civic knowledge is a separate requirement/)
  assert.match(text, /https:\/\/migri\.fi\/en\/information-on-finnish-citizenship/)
})
