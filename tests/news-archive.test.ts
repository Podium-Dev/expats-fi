import test from 'node:test'
import assert from 'node:assert/strict'
import { newsArchive } from '../src/lib/news-archive'

test('all reports appear once even if the lead is older or the archive exceeds 100 stories', () => {
  const stories = Array.from({ length: 128 }, (_, id) => ({
    id,
    publishedAt: id < 9 ? '2026-11-30T22:30:00Z' : '2026-11-30T21:59:59Z',
    featured: id === 10,
  }))
  const { featured, latest, months } = newsArchive(stories)
  assert.equal(featured.id, 10)
  assert.equal(latest.length, 6)
  assert.equal(months[0][0], 'December 2026')
  assert.equal(months[0][1].length, 3)
  assert.equal(months[1][0], 'November 2026')
  const all = [featured, ...latest, ...months.flatMap(([, group]) => group)]
  assert.equal(all.length, stories.length)
  assert.deepEqual(new Set(all), new Set(stories))
})
test('selected topics with few or no stories can render without an archive', () => {
  assert.equal(newsArchive([]).featured, undefined)
  const first = { id: 3, publishedAt: '2026-11-06T12:00:00Z' }
  assert.deepEqual(newsArchive([first]), { featured: first, latest: [], months: [] })
})
