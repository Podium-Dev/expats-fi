import { strict as assert } from 'node:assert'
import test from 'node:test'
import { shortcutFor } from '../src/lib/discovery'
import { guideForTopic, relatedGuideSlugs } from '../src/lib/guide-topics'
import { originalGuides } from '../src/data/original-guides'

const published = new Set(originalGuides.map((guide) => guide.slug))

test('regional ticket, broadband and employment searches prefer the practical guides', () => {
  for (const [q, suffix] of Object.entries({
    'HSL zones': 'public-transport',
    'train from Vantaa airport': 'public-transport',
    joukkoliikenne: 'public-transport',
    Föli: 'public-transport',
    taloyhtiölaajakaista: 'media-isp',
    'internet included in rent': 'media-isp',
    'wifi in apartment': 'media-isp',
    kirjanpito: 'entrepreneurship-accountancy',
    'English speaking jobs': 'employment-finding-work',
    kotivakuutus: 'finance-insurance',
    Finavia: 'finland-flights',
  })) {
    assert.ok(shortcutFor(q, published)?.[2].endsWith(suffix + '/'), q)
    assert.equal(shortcutFor(q, new Set()), undefined)
  }
  for (const q of [
    'airport jobs',
    'internet banking',
    'job interview',
    'moving van insurance',
    'family flights cancelled',
  ])
    assert.equal(shortcutFor(q), undefined)
})

test('related topics favour specific phrases, only use published guides and leave ambiguous queries alone', () => {
  for (const [q, suffix] of Object.entries({
    'What sort of ticket should we get at the airport?': 'public-transport',
    'Does the rent include internet in this building?': 'media-isp',
    'How do I get a Finnish personal identity code?': 'registration',
    'We have questions about a ferry from Tallinn': 'cruises',
    'Can I change my package holiday?': 'finnish-travel-agencies',
    'Where can I check local services?': 'living-in-finland-index',
    'My wages are missing': 'employment-law-and-disputes',
    'What do I need for my tax card?': 'living-in-finland-tax',
  })) {
    assert.ok(relatedGuideSlugs(q, published)[0]?.endsWith(suffix), q)
    assert.deepEqual(relatedGuideSlugs(q, new Set()), [])
  }
  for (const q of ['How can I apply?', 'Finland', 'Can you help me please?', 'boarding school'])
    assert.deepEqual(relatedGuideSlugs(q, published), [])
})

test('business taxes and taxes on a household purchase lead to different tasks', () => {
  for (const q of ['company tax', 'corporate taxes', 'business taxation']) {
    assert.ok(shortcutFor(q, published)?.[2].endsWith('entrepreneurship-taxation/'))
    assert.equal(shortcutFor(q, new Set()), undefined)
  }
  assert.ok(shortcutFor('sales tax', published)?.[2].endsWith('shopping-in-finland-sales-tax/'))
  assert.ok(shortcutFor('transfer tax', published)?.[2].endsWith('housing-tax-advantages-for-housing/'))
})

test('exact topic matches surface published guides before unrelated news and event mentions', () => {
  for (const [q, suffix] of Object.entries({
    'first week at home': 'living-in-finland-index',
    'summer camps': 'language-clubs-summer-camps',
    'church services': 'religion',
    'TV in English': 'television',
    'Viking Line': 'cruises',
    'number portability': 'telecommunications-and-media-index',
    'tour operator': 'finnish-travel-agencies',
    'Finnish puns': 'fingerpori',
    'ankle x-ray': '',
  })) {
    assert.equal(guideForTopic(q, new Set()), undefined)
    if (suffix) assert.ok(guideForTopic(q, published)?.endsWith(suffix), q)
    else assert.equal(guideForTopic(q, published), undefined)
  }
  for (const longer of ['jobs on a ferry', 'airport retail jobs', 'history of television'])
    assert.equal(guideForTopic(longer, published), undefined)
})
