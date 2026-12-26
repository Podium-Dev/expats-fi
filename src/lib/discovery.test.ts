import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeSearch, relevance, shortcutFor } from './discovery'
import { inWindow } from './events'
import { sourceFor } from './guide-review'
test('task phrases resolve to relevant destinations', () => {
  for (const [query, target] of Object.entries({
    tax: 'living-in-finland-tax',
    'tax card': 'living-in-finland-tax',
    'how do I get a tax card': 'living-in-finland-tax',
    daycare: 'daycare-and-preschool',
    'day care': 'daycare-and-preschool',
    doctor: 'public-healthcare',
    'residence permit': 'Immigration',
    DVV: 'registration',
    jobs: 'Work',
    verokortti: 'living-in-finland-tax',
    'kela card': 'living-in-finland-social-security',
    'sales tax': 'shopping-in-finland-sales-tax',
    'right to work': 'work-and-residence-permits',
    'job application': 'employment-finding-work',
    'doctor Helsinki': 'cities/helsinki/#health-station',
    'private doctor': 'private-healthcare',
    'events this week': 'when=week#events-listing',
    'what’s on': '/events/',
    tapahtumat: '/events/',
    'Y-tunnus': 'entrepreneurship-establishing',
    'civic knowledge': 'citizenship',
    'apartment costs': '#housing-costs',
    'commuting costs': '#commute',
    työmatka: '#commute',
    school: 'schooling-in-helsinki',
    'English speaking dentist': 'teeth-cleaning',
    'what to do this weekend': 'when=weekend',
    'rental deposit': 'lease-deposit',
    emergency: 'help',
    'driving licence': 'living-in-finland-driving',
    'driving license': 'living-in-finland-driving',
  })) {
    assert.ok(shortcutFor(query)?.[2].includes(target), query)
  }
  for (const q of ['bank account', 'open a bank account'])
    assert.ok(relevance(q, 'Opening a bank account in Finland', '') > 0)
})
test('match whole words and prefer title matches', () => {
  assert.equal(relevance('tax', 'Public transport', 'Buses and taxis'), 0)
  assert.ok(relevance('tax', 'Tax card', '') > relevance('tax', 'Guide', 'Tax card'))
  assert.equal(normalizeSearch('Hämeenlinna'), normalizeSearch('Hameenlinna'))
  assert.equal(shortcutFor(' '), undefined)
})
test('weekend filters include ongoing events and respect Helsinki midnight', () => {
  const sunday = new Date('2026-12-12T22:30:00Z')
  assert.equal(inWindow('2026-12-10', '2026-12-12', 'weekend', sunday), false)
  assert.equal(inWindow('2026-12-10', '2026-12-13', 'today', sunday), true)
  assert.equal(inWindow('2026-12-13', '2026-12-15', 'weekend', sunday), true)
  assert.equal(inWindow('2026-12-14', '2026-12-18', 'weekend', sunday), false)
})
test('external actions stay specific to the guide', () => {
  assert.ok(sourceFor('guide-living-in-finland-tax')?.[2].includes('vero.fi'))
  assert.equal(sourceFor('unrelated'), undefined)
})

test('task synonyms preserve meaning, qualification and publication state', () => {
  const cases = [
    ['sähkösopimus', 'housing-and-utilities'],
    ['student apartment Helsinki', 'student-housing'],
    ['serviced apartments', 'furnished-apartments'],
    ['compare accountants', 'english-speaking-accountants'],
    ['toiminimi accountant', 'english-speaking-accountants'],
    ['driving licence exchange', 'living-in-finland-driving'],
    ['phone number without bank ID', 'media-telephone'],
    ['removals from Ireland to Finland', 'international-movers'],
    ['family lawyer', 'entrepreneurship-lawyers'],
    ['Finnish flour', 'flour-power'],
    ['compare quotes', '/compare/'],
    ['sponsored listings', '/partners/'],
  ]
  for (const [phrase, part] of cases) assert.ok(shortcutFor(phrase)?.[2].includes(part), phrase)
  for (const phrase of [
    'phone repair',
    'school jobs',
    'food allergy',
    'bank careers',
    'sponsorship visa',
    'Facebook accountant course',
    'electrical engineer',
  ]) {
    assert.equal(shortcutFor(phrase), undefined, phrase)
  }
  // A fraud emergency must bypass routine account and complaints pages.
  for (const urgent of ['bank fraud', 'stolen bank card', 'unauthorised payment']) {
    assert.equal(shortcutFor(urgent, new Set())?.[2], '/help/#crime-and-documents')
  }
  assert.equal(shortcutFor('international movers', new Set()), undefined)
  assert.equal(shortcutFor('legal aid', new Set()), undefined)
  assert.equal(
    shortcutFor('tax card', new Set(['guide-living-in-finland-tax']))?.[2],
    '/resources/guide-living-in-finland-tax/',
  )
  assert.equal(shortcutFor('compare providers', new Set())?.[2], '/compare/')
})

test('work and event searches distinguish pay problems, income limits and registration', () => {
  for (const [target, terms] of [
    ['#income-ceiling', ['tuloraja', 'lisäprosentti', 'annual income ceiling', 'verokortti calculator']],
    [
      'wages-conditions',
      [
        'Palkkalaskelma',
        'payslip',
        'how do I read a payslip',
        'How do I read my first payslip?',
        'understand a Finnish pay stub',
        'check my first pay slip',
        'paystubs',
        'gross pay',
      ],
    ],
    ['employment-law-and-disputes', ['palkkaturva', 'unpaid wages', 'my employer has not paid me']],
    ['employment-contract', ['fixed term contract', 'koeaika', 'työsopimus']],
    ['employment-services', ['jobseeker registration', 'register as a job seeker', 'I lost my job']],
    ['employment-unions', ['unemployment fund', 'työttömyyskassa', 'ammattiliitto']],
    ['when=today', ['events today', 'what’s on today']],
    ['cost=free', ['free events in Helsinki', 'free activities']],
  ] as const) {
    for (const term of terms) {
      const match = shortcutFor(term)
      assert.ok(match?.[2].includes(target), term)
      if (target.startsWith('employment') || target === '#income-ceiling')
        assert.equal(shortcutFor(term, new Set()), undefined)
    }
  }
  for (const term of [
    'first pay day',
    'pay stub translation services',
    'late delivery to employer',
    'late delivery of salary documents',
    'international contract lawyer',
    'rental agreement',
  ])
    assert.equal(shortcutFor(term), undefined)
})
