import assert from 'node:assert/strict'
import test from 'node:test'
import { commuteCost, commuteDays, exampleHomes, duration } from '../src/lib/commute'
import { everydayGuides } from '../src/migrations/20261226_143500_everyday_guides'
import { originalGuides } from '../src/data/original-guides'
import { checklistTitles } from '../src/lib/article-checklists'
import { articleSeoTitle, articleSeoDescription } from '../src/lib/article-journeys'

test('commuting example agrees with the three illustrated homes', () => {
  const [a, b] = exampleHomes
  const days = commuteDays
  assert.deepEqual(commuteCost(a, days), { travel: 6000, total: 111000, minutes: 480, option: 'Daily fares' })
  assert.deepEqual(commuteCost(b, days), {
    travel: 9000,
    total: 104000,
    minutes: 960,
    option: '30-day ticket',
  })
  assert.deepEqual(commuteCost({ ...b, rent: '920', minutes: '60' }, days), {
    travel: 9000,
    total: 106000,
    minutes: 720,
    option: '30-day ticket',
  })
  assert.equal(duration(0), '0 min')
  assert.equal(duration(59), '59 min')
  assert.equal(duration(480), '8 h')
  assert.equal(duration(501), '8 h 21 min')
})
test('commuting handles Finnish decimals, zero days, optional pass and tied costs', () => {
  const [home] = exampleHomes
  const fields = { ...home, rent: '1 250,02', fare: '1,33', pass: '' }
  assert.equal(commuteCost(fields, '3')?.total, 130401)
  assert.equal(commuteCost({ ...fields, pass: '3.99' }, '3')?.option, 'Same price either way')
  assert.equal(commuteCost({ ...fields, pass: '0' }, '30')?.total, 130002)
  assert.equal(commuteCost({ ...fields, pass: '52' }, '0')?.total, 130002)
  assert.equal(commuteCost({ ...fields, pass: '52' }, '0')?.minutes, 0)
})
test('invalid input suppresses totals rather than silently pricing travel at zero', () => {
  const [home] = exampleHomes
  for (const days of ['-2', '1.5', '31', '', '1e2', 'NaN']) assert.equal(commuteCost(home, days), null)
  for (const [key, value] of [
    ['rent', ''],
    ['minutes', '1441'],
    ['extras', '-5'],
    ['pass', '1,250.99'],
    ['fare', '2e4'],
    ['pass', '-5'],
  ])
    assert.equal(commuteCost({ ...home, [key]: value }, '12'), null)
})

test('the 17 new guides retain their routes, use editable metadata and only offer interactive lists where available', () => {
  assert.equal(new Set(everydayGuides.map((g) => g.slug)).size, 17)
  for (const { slug, originalTitle, html, title, description } of everydayGuides) {
    assert.equal(originalGuides.find((g) => g.slug === slug)?.title, originalTitle, slug)
    assert.equal(articleSeoTitle(slug, 'Payload title'), 'Payload title', slug)
    assert.equal(articleSeoDescription(slug, 'Payload summary'), 'Payload summary', slug)
    assert.ok(title.length < 82 && description.length <= 185, slug)
    assert.ok(html.includes('href="https://') && html.includes('href="/'), slug)
    assert.equal(html.includes('<ul>'), !!checklistTitles[slug], slug)
    assert.doesNotMatch(html, /<h1|localhost|127\.0\.0\.1|javascript:|<script/i)
    assert.equal((html.match(/<h2>/g) || []).length, (html.match(/<\/h2>/g) || []).length, slug)
  }
})
