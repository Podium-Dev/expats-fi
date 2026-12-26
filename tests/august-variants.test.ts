import assert from 'node:assert/strict'
import test from 'node:test'
import type { Article } from '../src/payload-types'
import { augustVariants } from '../src/migrations/20261226_142100_august_guide_variants'
import { matchesOriginalGuide } from '../src/lib/update-seeded-guides'

const lexical = (html: string) => ({
  root: {
    type: 'root',
    children: [
      { type: 'text', text: html },
      { type: 'link', fields: { url: 'https://example.org/source' } },
    ],
  },
})

test('old seeds are distinct, slug-specific and protected against editorial changes', () => {
  const variants = augustVariants()
  assert.equal(new Set(variants.map(({ slug }) => slug)).size, 12)
  for (const { slug, previous, originalTitle } of variants) {
    const row = {
      slug,
      title: originalTitle,
      _status: 'published',
      description: previous.description,
      readingMinutes: previous.readingMinutes,
      content: lexical(previous.html),
    } as unknown as Article
    const accepts = (overrides: Partial<Article>) =>
      matchesOriginalGuide({ ...row, ...overrides }, originalTitle, lexical, true, previous)
    assert.equal(matchesOriginalGuide(row, originalTitle, lexical, true), false, slug)
    assert.equal(accepts({}), true, slug)
    for (const edit of [
      { slug: 'other' },
      { title: 'Editorial title' },
      { description: 'New description' },
      { _status: 'draft' as const },
      { readingMinutes: 5 },
      { reviewedAt: '2026-01-05' },
      { officialLink: 'https://example.org/updated' },
    ]) {
      assert.equal(accepts(edit), false, slug)
    }
    const changed = lexical(previous.html)
    changed.root.children[1].fields!.url = 'https://example.org/new'
    assert.equal(accepts({ content: changed as unknown as Article['content'] }), false, slug)
  }
})
