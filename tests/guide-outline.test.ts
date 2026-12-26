import assert from 'node:assert/strict'
import test from 'node:test'
import { guideOutline } from '../src/lib/guide-outline'

const heading = (text: string) => ({ type: 'heading', tag: 'h2', children: [{ type: 'text', text }] })
test('section links follow the published text and keep unique anchors across split rich text', () => {
  const first = heading('  Päivä 1? ')
  const second = heading('Päivä 1')
  const last = {
    type: 'heading',
    tag: 'h2',
    children: [
      { type: 'link', children: [{ text: 'A link' }] },
      { type: 'linebreak' },
      { text: 'in a heading' },
    ],
  }
  const nodes = [
    first,
    { type: 'paragraph', children: [{ text: 'Heading?' }] },
    second,
    heading(''),
    { ...heading('Sub'), tag: 'h3' },
    last,
  ]
  const before = JSON.stringify(nodes)
  const { sections, anchors } = guideOutline(nodes)
  assert.deepEqual(sections, [
    { id: 'topic-paiva-1', label: 'Päivä 1?' },
    { id: 'topic-paiva-1-2', label: 'Päivä 1' },
    { id: 'topic-a-link-in-a-heading', label: 'A link in a heading' },
  ])
  assert.equal(anchors.get(second), 'topic-paiva-1-2')
  assert.equal(anchors.get(last), 'topic-a-link-in-a-heading')
  assert.equal(JSON.stringify(nodes), before)
})
test('a revised job search keeps its old fragment and special characters cannot create URL syntax', () => {
  const { sections } = guideOutline(
    [
      heading('Job search'),
      heading('Work & pay?'),
      heading('??'),
      heading('職場'),
      heading('Work & pay 2'),
      heading('Work & pay'),
    ],
    true,
  )
  assert.deepEqual(
    sections.map((s) => s.id),
    [
      'job-search-english',
      'topic-work-pay',
      'topic-section',
      'topic-職場',
      'topic-work-pay-2',
      'topic-work-pay-3',
    ],
  )
})
