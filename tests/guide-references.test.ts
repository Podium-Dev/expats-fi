import { strict as assert } from 'node:assert'
import test from 'node:test'
import { correctionEmail, guideReferences } from '../src/lib/guide-references'
import type { Article } from '../src/payload-types'

function content(...children: unknown[]): Article['content'] {
  return {
    root: {
      type: 'root',
      version: 1,
      direction: 'ltr',
      format: '',
      indent: 0,
      children: [{ type: 'paragraph', version: 1, children }],
    },
  }
}
function link(url: string, label = 'Read more', linkType = 'custom') {
  return { type: 'link', fields: { url, linkType }, children: [{ type: 'text', text: label }] }
}

test('link list uses published visible external links once, in reading order', () => {
  const ref = link('https://www.vero.fi/en/', 'Tax office')
  const b = link('https://www.kkv.fi/en/', 'Consumer ')
  b.children.push({ type: 'text', text: 'advice' })
  assert.deepEqual(guideReferences(content(b, ref, b), { url: ref.fields.url, label: 'Official guidance' }), [
    { href: ref.fields.url, host: 'vero.fi', label: 'Official guidance' },
    { href: b.fields.url, host: 'kkv.fi', label: 'Consumer advice' },
  ])
})
test('internal references, actions and non-public URLs are omitted', () => {
  const urls = [
    '/housing/',
    'https://expats.fi/',
    'https://www.expats.fi/',
    'mailto:moi@expats.fi',
    'tel:112',
    'http://example.org',
    'https://',
    'javascript:alert(1)',
    'https://name:pass@example.org/',
  ]
  assert.deepEqual(
    guideReferences(content(...urls.map((u) => link(u)), link('https://example.org', 'Hidden', 'internal'))),
    [],
  )
})
test('a correction draft identifies the public page and cannot add recipients', () => {
  const mail = new URL(correctionEmail('guide-finance-loans'))
  assert.equal(mail.protocol, 'mailto:')
  assert.equal(mail.pathname, 'moi@expats.fi')
  assert.match(mail.searchParams.get('body')!, /^https:\/\/expats\.fi\/resources\/guide-finance-loans\//)
  const personal = new URL(correctionEmail('slug?x=1&cc=another'))
  assert.deepEqual([...personal.searchParams.keys()], ['subject', 'body'])
})
