import test from 'node:test'
import assert from 'node:assert/strict'
import { articleChecklist, checklistText } from '../src/lib/article-checklists'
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
