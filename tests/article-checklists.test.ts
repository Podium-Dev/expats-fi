import test from 'node:test'
import assert from 'node:assert/strict'
import { articleChecklist, checklistText } from '../src/lib/article-checklists'
import { toolDirectory } from '../src/lib/tool-directory'
import { shortcutFor } from '../src/lib/discovery'
import type { Article } from '../src/payload-types'

const slug = 'guide-finance-account'
const item = {
  type: 'listitem',
  children: [
    { type: 'text', text: 'Question.', format: 1 },
    { type: 'text', text: ' First step', format: 0 },
  ],
}
function doc(row: unknown) {
  return {
    root: {
      children: [{ type: 'heading' }, { type: 'list', tag: 'ul', listType: 'bullet', children: [item, row] }],
    },
  } as Article['content']
}
test('only opt-in guides with a simple text list get an interactive checklist', () => {
  assert.equal(articleChecklist('other', doc(item)), null)
  assert.equal(
    articleChecklist(slug, doc({ type: 'listitem', children: [...item.children, { type: 'link' }] })),
    null,
  )
  assert.equal(articleChecklist(slug, doc({ type: 'listitem', children: [] })), null)
  const parsed = articleChecklist(slug, doc(item))
  assert.ok(parsed)
  assert.equal(parsed.index, 1)
  assert.equal(parsed.items.length, 2)
  assert.equal(
    checklistText(parsed.title, parsed.items, [1], '/bank/'),
    'First bank appointment\n\n[ ] Question. First step\n\n[x] Question. First step\n\n/bank/',
  )
})

test('the tools page links only to available calculators and printable checklists', () => {
  const ordinary = { slug, content: doc(item) }
  const offer = { slug: 'guide-moving-to-finland-international-movers', content: doc(item) }
  const tax = { slug: 'guide-entrepreneurship-taxation', content: doc({}) }
  const shown = toolDirectory([ordinary, offer, tax])
  assert.deepEqual(shown.lists, [
    {
      name: 'First bank appointment',
      path: '/resources/guide-finance-account/#checklist',
      count: 2,
    },
  ])
  const entries = shown.groups.flatMap((group) => group.items)
  assert.equal(entries.filter((entry) => entry.guide).length, 1)
  assert.ok(entries.some((entry) => entry.path.endsWith('taxation/#vat')))
  const prepared = toolDirectory([{ ...offer, arrival: { providersTitle: 'Available providers' } }])
  assert.equal(
    prepared.groups.flatMap((group) => group.items).filter((entry) => entry.path.endsWith('#compare')).length,
    1,
  )
  assert.ok(
    toolDirectory([])
      .groups.flatMap((group) => group.items)
      .every((entry) => !entry.guide),
  )
  assert.equal(shortcutFor('calculators')?.[2], '/tools/')
  assert.equal(shortcutFor('VAT calculator')?.[2], '/resources/guide-entrepreneurship-taxation/#vat')
})
