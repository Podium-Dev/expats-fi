import { strict as assert } from 'node:assert'
import test from 'node:test'
import { emailPath, emailTopics, exampleText, pairedText } from '../src/data/finnish-emails'
import { shortcutFor } from '../src/lib/discovery'
import { onlineShopping } from '../src/data/online-shopping'
import { seasonsGuide } from '../src/data/seasons'

test('email templates have stable links and matching bilingual placeholders', () => {
  const anchors = new Set<string>()
  for (const group of emailTopics) {
    for (const key of [group.id, ...group.examples.map((sample) => sample.id)]) {
      assert.match(key, /^[a-z][a-z-]+$/)
      assert.ok(!anchors.has(key))
      anchors.add(key)
    }
    for (const example of group.examples) {
      const fi = exampleText(example, 'fi')
      const en = exampleText(example, 'en')
      assert.equal(fi.match(/\[[^\]]+\]/g)?.length, en.match(/\[[^\]]+\]/g)?.length)
      assert.match(fi, /^Aihe: .+\n\nHei,\n\n.+\n\nYstävällisin terveisin\n\[oma nimi\]$/)
      assert.match(en, /^Subject: .+\n\nHello,\n\n.+\n\nKind regards,\n\[your name\]$/)
      assert.equal(pairedText(example), fi + '\n\n——\n\n' + en)
    }
  }
  assert.ok(anchors.has('online-orders'))
  assert.ok(onlineShopping.html.includes(emailPath + '#online-orders'))
})

test('direct task searches target the relevant published tool or guide', () => {
  const published = new Set([onlineShopping.slug, seasonsGuide.slug])
  for (const q of ['Finnish email templates', 'email in Finnish', 'message to landlord', 'sähköposti']) {
    assert.equal(shortcutFor(q, new Set())?.[2], emailPath, q)
  }
  for (const q of ['Posti scam', 'late delivery', 'online returns', 'verkkokauppa']) {
    assert.equal(shortcutFor(q, published)?.[2], '/resources/' + onlineShopping.slug + '/', q)
    assert.equal(shortcutFor(q, new Set()), undefined)
  }
  for (const q of ['daylight hours Helsinki', 'sunset in Turku', 'Oulu sunrise', 'auringonlasku']) {
    assert.equal(shortcutFor(q, published)?.[2], '/resources/' + seasonsGuide.slug + '/#daylight', q)
    assert.equal(shortcutFor(q, new Set()), undefined)
  }
})
