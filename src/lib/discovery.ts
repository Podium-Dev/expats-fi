const aliases: Record<string, string> = {
  licence: 'license',
  licences: 'license',
  licenses: 'license',
  taxes: 'tax',
  taxation: 'tax',
  verokortti: 'tax card',
  vero: 'tax',
  dvv: 'registration',
  migri: 'immigration',
  lääkäri: 'healthcare',
  doctor: 'healthcare',
  doctors: 'healthcare',
  dentists: 'dental',
  dentist: 'dental',
  daycare: 'childcare',
  päiväkoti: 'childcare',
  jobs: 'job',
  working: 'work',
  weekend: 'weekend',
  renting: 'rent',
  rental: 'rent',
  vuokra: 'rent',
  deposits: 'deposit',
  permits: 'permit',
  accountants: 'accountant',
  accounting: 'accountant',
  accountancy: 'accountant',
  kirjanpitäjä: 'accountant',
  kirjanpitaja: 'accountant',
  bookkeeper: 'accountant',
  bookkeeping: 'accountant',
  lawyers: 'lawyer',
  schools: 'school',
  cards: 'card',
  companies: 'company',
  movers: 'mover',
  muuttofirma: 'mover',
  removals: 'mover',
  apartments: 'apartment',
  flats: 'apartment',
  flat: 'apartment',
}
export function normalizeSearch(text: string) {
  return (
    text
      .toLowerCase()
      .replace(/\bday care\b/g, 'daycare')
      .replace(/\bmoving (?:compan(?:y|ies)|firms?|services?)\b/g, 'mover')
      .replace(/\b(?:sim[ -]?cards?|prepaid sim)\b/g, 'sim')
      .match(/[\p{L}\p{N}]+/gu)
      ?.flatMap((word) => (Object.hasOwn(aliases, word) ? aliases[word] : word).split(' '))
      .filter(
        (word) =>
          ![
            'a',
            'an',
            'the',
            'do',
            'how',
            'i',
            'can',
            'get',
            'what',
            'where',
            'this',
            'is',
            'to',
            'my',
            'for',
            'in',
            'find',
            'open',
          ].includes(word),
      )
      .join(' ')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') || ''
  )
}
export function relevance(query: string, title: string, details: string) {
  const q = normalizeSearch(query)
  if (!q) return 0
  const heading = normalizeSearch(title),
    terms = new Set(heading.split(' '))
  const all = new Set((heading + ' ' + normalizeSearch(details)).split(' '))
  if (!q.split(' ').every((t) => all.has(t) || [...all].some((w) => t.length >= 4 && w.startsWith(t))))
    return 0
  return (
    (heading === q ? 100 : heading.includes(q) ? 50 : 1) +
    q.split(' ').reduce((n, t) => n + (terms.has(t) ? 12 : all.has(t) ? 3 : 0), 0)
  )
}
export const shortcuts = [
  [
    'Leaving Finland',
    'Checklist for moving away from Finland',
    '/resources/guide-moving-to-finland-leaving-finland/',
  ],
  ['Housing terms', 'Read a Finnish housing advert', '/resources/guide-housing-real-estate-terms/#read-ad'],
  ['Compare services', 'Compare providers and costs in Finland', '/compare/'],
  ['Sponsorship', 'Enquire about guide sponsorships', '/partners/'],
  ['Dairy', 'Finnish dairy labels and alternatives', '/lost-in-the-aisles/dairy/'],
  ['Flour', 'Finnish flour and baking ingredients', '/lost-in-the-aisles/flour-power/'],
  ['Meat cuts', 'Finnish meat cuts in English', '/lost-in-the-aisles/a-cut-above/'],
  ['Fish names', 'Fish at a Finnish supermarket', '/lost-in-the-aisles/a-reel-catch/'],
  [
    'Accountant',
    'Compare English-speaking accountants in Finland',
    '/resources/english-speaking-accountants-finland/',
  ],
  [
    'Bookkeeping basics',
    'How bookkeeping works in Finland',
    '/resources/guide-entrepreneurship-accountancy/',
  ],
  [
    'SIM card',
    'Prepaid SIM cards and mobile plans',
    '/resources/guide-telecommunications-and-media-telephone/',
  ],
  [
    'Corporate accommodation',
    'Book a stay for a new hire',
    '/resources/guide-housing-corporate-accommodation-in-finland/',
  ],
  [
    'Project accommodation',
    'Plan apartments for a changing crew',
    '/resources/guide-housing-project-accommodation-in-finland/',
  ],
  [
    'Self storage',
    'Compare storage and redelivery between homes',
    '/resources/guide-moving-to-finland-storage-warehousing/',
  ],
  [
    'Removal goods',
    'Customs for household goods, vehicles and pets',
    '/resources/guide-moving-to-finland-importing-and-customs/',
  ],
  [
    'Moving company',
    'Compare movers to Finland and find local moving help',
    '/resources/guide-moving-to-finland-international-movers/',
  ],
  [
    'Relocation services',
    'Compare relocation services in Finland',
    '/resources/guide-moving-to-finland-relocation-services/',
  ],
  [
    'Relocation package',
    'What will your employer cover?',
    '/resources/guide-moving-to-finland-relocation-services/#compare',
  ],
  [
    'International movers',
    'Compare international movers to Finland',
    '/resources/guide-moving-to-finland-international-movers/',
  ],
  [
    'Furnished apartments',
    'Compare furnished apartments in Helsinki',
    '/resources/guide-housing-furnished-apartments-in-finland/',
  ],
  ['Bank account', 'Opening a bank account in Finland', '/resources/guide-finance-account/'],
  [
    'Student housing',
    'Student housing and what to do without an offer',
    '/resources/guide-housing-student-housing-in-finland/',
  ],
  [
    'Electricity contract',
    'Set up electricity without bank ID',
    '/resources/guide-housing-housing-and-utilities/',
  ],
  [
    'Electricity',
    'Setting up electricity and other utilities',
    '/resources/guide-housing-housing-and-utilities/',
  ],
  ['English schools', 'English-language schooling in Helsinki', '/family/schooling-in-helsinki/'],
  ['International school', 'School options in Helsinki', '/family/schooling-in-helsinki/'],
  ['YKI', 'Prepare for the YKI test', '/learn-finnish/#yki'],
  ['Emergency housing', 'Where to get housing help', '/help/#housing-trouble'],
  [
    'Groceries',
    'Compare supermarket prices and find Finnish labels',
    '/resources/guide-shopping-in-finland-groceries/',
  ],
  ['Grocery shopping', 'Compare Finnish supermarkets', '/resources/guide-shopping-in-finland-groceries/'],
  ['Supermarket', 'Look up a Finnish product name', '/lost-in-the-aisles/'],
  ['Shopping list', 'Create a Finnish–English shopping list', '/lost-in-the-aisles/'],
  ['Legal aid', 'Finding legal help in English', '/resources/guide-entrepreneurship-lawyers/'],
  ['Legal advice', 'Find the right legal adviser', '/resources/guide-entrepreneurship-lawyers/'],
  ['Licence exchange', 'Exchanging a foreign driving licence', '/resources/guide-living-in-finland-driving/'],
  [
    'Foreign driving licence',
    'Can you drive on your current licence?',
    '/resources/guide-living-in-finland-driving/',
  ],
  ['Lawyer', 'Legal help and business lawyers in Finland', '/resources/guide-entrepreneurship-lawyers/'],
  ['Driving licence', 'Driving in Finland and licence rules', '/resources/guide-living-in-finland-driving/'],
  ['DVV', 'Registration and identity codes', '/resources/guide-moving-to-finland-registration/'],
  ['Tax card', 'Personal taxes and your tax card', '/resources/guide-living-in-finland-tax/'],
  ['Doctor', 'Public healthcare in Finland', '/resources/guide-living-in-finland-public-healthcare/'],
  ['Rental deposit', 'Leases, deposits and moving in', '/housing/lease-deposit-and-moving-in/'],
  ['Weekend', 'Helsinki events this weekend', '/events/?when=weekend#events-listing'],
  ['Daycare', 'Daycare and family services', '/family/daycare-and-preschool/'],
  ['Kela card', 'Kela and the first 90 days', '/start-here/first-90-days-in-finland/'],
  ['Jobs', 'Work and job hunting', '/resources/?category=Work%20%26%20money#resource-library'],
  ['Emergency', 'Where to get help', '/help/'],
  [
    'Residence permit',
    'Immigration and permits',
    '/resources/?category=Immigration%20%26%20permits#resource-library',
  ],
  ['Tax', 'Personal taxes in Finland', '/resources/guide-living-in-finland-tax/'],
  ['School', 'Schools and family life', '/family/schooling-in-helsinki/'],
  [
    'English speaking dentist',
    'Dental care guide',
    '/resources/teeth-cleaning-in-finlands-public-dental-care-what-it-costs-and-why-everyone-pays-something-different/',
  ],
  ['Cities', 'Find your city in Finland', '/cities/'],
  ['Checklist', 'Your first 90 days', '/start-here/first-90-days-in-finland/#checklist'],
]

// Match an entire task, so an incidental word cannot override an unrelated query.
// Alternate terminology is kept out of the public suggestions list.
const taskPhrases: Array<[string, RegExp]> = [
  [
    'Leaving Finland',
    /^(?:leaving(?: finland)? checklist|move abroad|moving (?:out of finland|away from finland|abroad)|leaving finland)$/,
  ],
  [
    'Housing terms',
    /^(?:(?:finnish )?(?:housing|rent|property|real estate|apartment) (?:advert|advertisement|terms|abbreviations|vocabulary)|[1-9]h (?:k|kk|avok)|velaton hinta|hoitovastike|yhtiovastike|kaksio|yksio)$/,
  ],
  [
    'Corporate accommodation',
    /^(?:(?:corporate|employer|employees?|company|business) (?:housing|apartment|stay|accommodation)|(?:housing|apartment|accommodation) (?:new )?(?:employees?|hires?))$/,
  ],
  [
    'Project accommodation',
    /^(?:(?:crew|team|staff|workers?|project|contractors?|construction) (?:housing|apartment|accommodation)|(?:staff )?(?:housing|apartment|accommodation) (?:construction )?(?:crews?|teams?|workers?|contractors?)|tyomajoitus|project room planner)$/,
  ],
  [
    'Self storage',
    /^(?:(?:(?:self|furniture|temporary|moving) )?storage(?: units?)?|(?:store|storing) (?:personal |household )?(?:belongings|furniture|goods|boxes)|pienvarasto|varastointi)$/,
  ],
  [
    'Removal goods',
    /^(?:moving customs|customs (?:clearance|declaration|(?:removal|household|personal) goods)|(?:bring(?:ing)?|import(?:ing)?) (?:household goods|furniture|belongings|cars?|vehicles?)|removal goods declaration|moving (?:with )?(?:pets|pet|dog|cat)|muuttotavarat)$/,
  ],
  ['Compare services', /^(?:compare (?:providers|prices|quotes)|service comparison)$/],
  [
    'Sponsorship',
    /^(?:sponsored (?:listing|listings|placement)|sponsor guide|advertise(?: with expats(?: fi)?)?|advertising|guide sponsorship)$/,
  ],
  [
    'Student housing',
    /^(?:(?:international |exchange )?student (?:room|apartment|housing|housing application|accommodation|rent)|hoas|toas|tys|opiskelija asunto)$/,
  ],
  [
    'Furnished apartments',
    /^(?:(?:temporary )?furnished|serviced|short term|monthly|(?:one|1) month) (?:apartment|housing|accommodation|rent|stay|room)$/,
  ],
  [
    'International movers',
    /^(?:(?:moving|shipping|transporting) (?:household goods|furniture|belongings|quote|quotes|estimate)|(?:international )?mover (?:from|quote|quotes|cost|prices)(?: [a-z]+){0,3}|removal company|international moving)$/,
  ],
  ['Relocation services', /^relocation (?:help|company|companies|support|expenses|agent|consultant)$/],
  [
    'Accountant',
    /^(?:(?:(?:compare|english|toiminimi|oy|business|small business|sole trader) )?accountant(?: (?:firm|firms|fees|prices|cost|services|quote))?|tilitoimisto)$/,
  ],
  [
    'Lawyer',
    /^(?:(?:business|immigration|employment|family|english|contract|divorce) lawyer|asianajaja|legal help|attorney|oikeusapu)$/,
  ],
  [
    'Driving licence',
    /^(?:drive|driving|ajokortti|exchange (?:foreign )?(?:driving )?license|(?:foreign )?driving license exchange|foreign license|driving permit)$/,
  ],
  [
    'Electricity contract',
    /^(?:sahkosopimus|utilities|electricity(?: contract)? (?:(?:before|without|no) (?:finnish )?(?:bank id|online banking|banking credentials|bank account)|moving home))$/,
  ],
  [
    'SIM card',
    /^(?:(?:prepaid )?(?:esim|sim|phone|phone number|mobile data|mobile plan|sim package)(?: without (?:bank id|credentials))?|finnish (?:sim|phone number|mobile number)|puhelinliittyma)$/,
  ],
  [
    'Bank account',
    /^(?:(?:finnish )?(?:banking|bank credentials|bank account|bank id)(?: (?:before|without|no) (?:finnish )?(?:bank id|id|strong identification|bank credentials))?|pankkitili|verkkopankkitunnukset)$/,
  ],
  [
    'English schools',
    /^(?:wilma|(?:mid year )?school (?:admission|admissions|enrolment|enrollment|registration)|(?:english language|bilingual|english speaking) school|koulu)$/,
  ],
  ['Groceries', /^(?:grocery (?:store|stores|price|prices)|food shopping|supermarket prices|ruokakauppa)$/],
  ['Shopping list', /^(?:grocery list|finnish supermarket|ingredients(?: finnish)?|ostoslista)$/],
  ['Dairy', /^(?:milk|maito|piima|buttermilk|sour cream|dairy products)(?: finnish)?$/],
  ['Flour', /^(?:finnish flour|vehnajauho|self raising flour|baking powder)$/],
  ['Fish names', /^(?:fish finnish|kirjolohi|lohi)$/],
  ['Meat cuts', /^(?:kassler|meat finnish|jauheliha)$/],
]
const byName = new Map(shortcuts.map((item) => [item[0], item]))
const byPhrase = new Map(shortcuts.map((item) => [normalizeSearch(item[0]), item]))
export function shortcutFor(query: string, publishedSlugs?: ReadonlySet<string>) {
  const phrase = normalizeSearch(query)
  if (!phrase) return
  const task = phrase.replace(/^(?:english speaking |prepaid )/, '').replace(/ (?:helsinki|finland)$/, '')
  const alternative = taskPhrases.find(([, pattern]) => pattern.test(task) || pattern.test(phrase))?.[0]
  const shortcut = /^(bookkeeping|accounting|accountancy)( in finland)?$/i.test(query.trim())
    ? byName.get('Bookkeeping basics')
    : (byPhrase.get(phrase) ?? byPhrase.get(task) ?? (alternative ? byName.get(alternative) : undefined))
  const slug = shortcut?.[2].match(/^\/resources\/([^/?#]+)\//)?.[1]
  if (slug && publishedSlugs && !publishedSlugs.has(slug)) return
  return shortcut
}
