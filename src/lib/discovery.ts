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
    'Daylight',
    'Sunrise, sunset and daylight by city',
    '/resources/guide-living-in-finland-seasons/#daylight',
  ],
  [
    'Public transport',
    'Airport trains, tickets and public transport',
    '/resources/guide-travel-finland-public-transport/',
  ],
  [
    'Home internet',
    'Check the broadband connection in your building',
    '/resources/guide-telecommunications-and-media-isp/',
  ],
  ['Loan costs', 'Compare instalments and total repayments', '/resources/guide-finance-loans/#repayments'],
  ['Bank fraud', 'Contact your bank immediately about suspected fraud', '/help/#crime-and-documents'],
  ['Bank complaint', 'Dispute a charge or insurance decision', '/resources/guide-finance-disputes/'],
  ['Home insurance', 'Compare cover for renters, travel and vehicles', '/resources/guide-finance-insurance/'],
  [
    'VAT calculator',
    'Find the tax in a price or add VAT to a quote',
    '/resources/guide-entrepreneurship-taxation/#vat',
  ],
  [
    'Tax card limit',
    'Check your annual income ceiling',
    '/resources/guide-living-in-finland-tax/#income-ceiling',
  ],
  ['Payslip', 'Read your payslip and check your hours', '/resources/guide-employment-wages-conditions/'],
  [
    'Unpaid wages',
    'Missing pay and the wage guarantee deadline',
    '/resources/guide-employment-employment-law-and-disputes/',
  ],
  [
    'Job offer',
    'What to check in an employment contract',
    '/resources/guide-employment-employment-contract/',
  ],
  [
    'Jobseeker registration',
    'Register when your job ends',
    '/resources/guide-employment-employment-services/',
  ],
  ['Unemployment fund', 'Compare fund and union membership', '/resources/guide-employment-unions/'],
  ['Events today', 'What’s on today in the Helsinki region', '/events/?when=today#events-listing'],
  ['Free events', 'Upcoming events with free entry', '/events/?cost=free#events-listing'],
  ['School holidays', 'School holidays and term dates by city', '/family/school-holidays-2027/'],
  ['Public holidays', 'Finnish public and bank holidays in 2027', '/finnish-year/public-holidays-2027/'],
  ['Job search', 'Find work in Finland', '/resources/guide-employment-finding-work/'],
  ['Flights', 'Flying to and within Finland', '/resources/guide-travel-finland-flights/'],
  [
    'Leaving Finland',
    'Checklist for moving away from Finland',
    '/resources/guide-moving-to-finland-leaving-finland/',
  ],
  [
    'Commute calculator',
    'Compare rent, commuting costs and travel time',
    '/resources/guide-living-in-finland-city-by-city/#commute',
  ],
  [
    'Apartment costs',
    'Estimate your cash and monthly housing charges',
    '/resources/guide-housing-buying-property-in-finland/#housing-costs',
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
  ['Finnish email', 'Finnish email templates with English translations', '/learn-finnish/email-templates/'],
  [
    'Online shopping',
    'Online orders, refunds, delivery and scams',
    '/resources/guide-shopping-in-finland-online-shopping/',
  ],
  ['YKI dates', 'YKI dates, fees and citizenship levels', '/resources/yki-test-finland-2027/'],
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
  [
    'Kela card',
    'Kela applications, cards and medical care',
    '/resources/guide-living-in-finland-social-security/',
  ],
  [
    'Work permit',
    'Working in Finland and the right to work',
    '/resources/guide-moving-to-finland-work-and-residence-permits/',
  ],
  [
    'Citizenship test',
    'Finnish citizenship and the civic knowledge requirement',
    '/resources/guide-moving-to-finland-citizenship/',
  ],
  ['Business tax', 'VAT and prepayments for a business', '/resources/guide-entrepreneurship-taxation/'],
  ['Sales tax', 'Read the VAT on a Finnish receipt', '/resources/guide-shopping-in-finland-sales-tax/'],
  [
    'Start a business',
    'Register a company and prepare the first invoice',
    '/resources/guide-entrepreneurship-establishing/',
  ],
  [
    'Hire staff',
    'What to do before you hire your first employee',
    '/resources/guide-entrepreneurship-employer-information/',
  ],
  [
    'Labour market',
    'Compare vacancies by area and working language',
    '/resources/guide-employment-finnish-labour-market/',
  ],
  ['Events this week', 'Events in the next seven days', '/events/?when=week#events-listing'],
  ['Events', 'Upcoming events around Helsinki', '/events/'],
  [
    'Private healthcare',
    'Check the full price of a doctor’s visit',
    '/resources/guide-living-in-finland-private-healthcare/',
  ],
  [
    'Housing allowance',
    'Which housing support should I check?',
    '/resources/guide-housing-financial-support-for-housing/',
  ],
  [
    'Transfer tax',
    'Tax on housing shares and real estate',
    '/resources/guide-housing-tax-advantages-for-housing/',
  ],
  ['Mortgage', 'Compare bank offers for a home loan', '/resources/guide-housing-home-loans-in-finland/'],
  [
    'Estate agents',
    'Compare commissions and selling agreements',
    '/resources/guide-housing-estate-agents-in-finland/',
  ],
  [
    'Rental investment',
    'Rental yield and cash flow',
    '/resources/guide-housing-investment-property-in-finland/',
  ],
  [
    'Selling a home',
    'Selling, disclosures and handover',
    '/resources/guide-housing-selling-property-in-finland/',
  ],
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
  ['Tools', 'Calculators, checklists and calendars', '/tools/'],
  ['Cities', 'Find your city in Finland', '/cities/'],
  ['Checklist', 'Your first 90 days', '/start-here/first-90-days-in-finland/#checklist'],
]

// Match an entire task, so an incidental word cannot override an unrelated query.
// Alternate terminology is kept out of the public suggestions list.
const taskPhrases: Array<[string, RegExp]> = [
  ['YKI dates', /^(?:yki(?: test)? (?:2027|dates|fees|registration|booking|price|levels?)(?: 2027)?|book yki(?: test)?|yki test)$/],
  [
    'Commute calculator',
    /^(?:(?:commute|commuting) (?:calculator|time|budget|costs?)|compare commutes?|rent and (?:commute|commuting)|tyomatka(?:kulut)?)$/,
  ],
  [
    'Apartment costs',
    /^(?:apartment (?:buying )?(?:costs?|budget|calculator)|housing costs calculator|debt free price|apartment transfer tax|buy(?:ing)? (?:apartment|home|property))$/,
  ],
  [
    'Tools',
    /^(?:tools|calculators|checklists|tools and downloads|all tools|calculators and checklists|downloads)$/,
  ],
  [
    'School holidays',
    /^(?:(?:finnish |finland )?(?:school (?:holidays?|calendar|term dates|breaks?|vacations?)|winter break|autumn break|hiihtoloma|talviloma|syysloma|koulujen loma ajat))(?: finland)?(?: 2027)?$/,
  ],
  [
    'Public holidays',
    /^(?:(?:finnish |finland )?(?:(?:public |national |bank )?holidays?(?: calendar)?|long weekends?|arkipyhat|pyhapaivat))(?: finland)?(?: 2027)?$/,
  ],
  [
    'VAT calculator',
    /^(?:(?:finnish |finland )?(?:vat|alv)(?: calculator| laskuri| calculator finland| finland)|alvlaskuri|(?:add|calculate|remove) (?:vat|alv))$/,
  ],
  [
    'Tax card limit',
    /^(?:tuloraja|lisaprosentti|(?:annual |tax card |tax )?income (?:limit|ceiling)|tax card calculator|two employers)$/,
  ],
  ['Tax card', /^(?:vero tax card|mytax|omavero|tax return|income tax|tax withheld)$/],
  [
    'Payslip',
    /^(?:(?:(?:read|understand|check) )?(?:first )?(?:finnish )?pay ?(?:slips?|stubs?)|palkkalaskelma|palkkakuitti|nettopalkka|bruttopalkka|shift allowance|gross pay)$/,
  ],
  [
    'Unpaid wages',
    /^(?:palkkaturva|wage guarantee|(?:late|missing|unpaid) (?:salary|pay|wages)|employer (?:has )?not paid(?: me)?|salary not paid)$/,
  ],
  [
    'Job offer',
    /^(?:tyosopimus|koeaika|(?:work|employment|fixed term|zero hours?) contract|(?:trial|probation) period|collective agreement)$/,
  ],
  [
    'Jobseeker registration',
    /^(?:register (?:as )?job ?seeker|job ?seeker registration|job market finland|job ends|lost job|laid off|tyonhakija|yleistuki|unemployment|unemployed)$/,
  ],
  [
    'Unemployment fund',
    /^(?:unemployment funds?|tyottomyyskassa|ansiopaivaraha|trade unions?|ammattiliitto)$/,
  ],
  [
    'Events',
    /^(?:s on|whats on|tapahtumat|event calendar|upcoming events?|helsinki events?|tapahtumat helsinki)$/,
  ],
  [
    'Events this week',
    /^(?:(?:s on|whats on|events?|helsinki events?) (?:week|next (?:7|seven) days)|week events?|talla viikolla)$/,
  ],
  [
    'DVV',
    /^(?:population register|population information system|registration appointment|appointment registration)$/,
  ],
  [
    'Work permit',
    /^(?:right work|immigration|work authori[sz]ation|permit work|enter finland|eu registration|work permit application)$/,
  ],
  [
    'Citizenship test',
    /^(?:(?:finnish )?citizenship(?: test| application| requirements)?(?: 2027)?|kansalaisuuskoe|civic knowledge|naturali[sz]ation)$/,
  ],
  ['Kela card', /^(?:kela kortti|kelakortti|omakela|y ?77e)$/],
  ['Business tax', /^(?:company|corporate|business) tax(?: registration)?$/],
  ['Sales tax', /^(?:sales tax|verollinen|veroton|(?:finnish )?(?:vat|alv) receipt)$/],
  [
    'Start a business',
    /^(?:toiminimi|y tunnus|business id|register company|company registration|set up company)$/,
  ],
  ['Hire staff', /^(?:hir(?:e|ing) (?:first )?(?:employees?|staff)|first payroll|employer register)$/],
  ['Labour market', /^(?:labou?r market|vacancy survey|job market statistics)$/],
  ['Private healthcare', /^(?:private (?:healthcare|clinic|appointment)(?: cost)?|clinic fee)$/],
  ['Housing allowance', /^(?:housing (?:support|benefit)|student housing supplement|asumistuki)$/],
  ['Transfer tax', /^(?:varainsiirtovero|mortgage interest deduction|home sale tax)$/],
  ['Mortgage', /^(?:mortgages?|home loan|asuntolaina|euribor|asp account)$/],
  ['Estate agents', /^(?:(?:real )?estate agents?(?: fees?)?|valityspalkkio|brokerage commission)$/],
  ['Rental investment', /^(?:rent out|rental (?:investment|yield)|investment property|rent yield|buy let)$/],
  ['Selling a home', /^(?:sell|selling) (?:home|house|apartment|property)$/],
  ['Free events', /^(?:free events?|free activities|free things)$/],
  ['Events today', /^(?:events? today|today events?|today|what s on today|s on today)$/],
  ['Weekend', /^(?:events? weekend|weekend events?)$/],
  [
    'Daylight',
    /^(?:(?:finland|helsinki|espoo|vantaa|oulu|turku|tampere|winter|summer) )?(?:sunrise(?: sunset)?|sunset|daylight(?: hours)?|day length|auringonnousu|auringonlasku)(?: times?)?(?: helsinki| espoo| vantaa| tampere| turku| oulu)?$/,
  ],
  [
    'Public transport',
    /^(?:(?:helsinki )?airport (?:train|bus|ticket|city (?:centre|center))|train (?:from )?(?:helsinki |vantaa )?airport|(?:hsl|nysse|foli|turku)(?: bus| buses)?(?: zones| tickets?| app)?|(?:abc|tram|child|bus) tickets?|joukkoliikenne|lentoasema)$/,
  ],
  [
    'Home internet',
    /^(?:(?:home |building |fibre |fiber )?(?:broadband|internet|wifi)(?: included rent| without bank id| connection| apartment)?|router(?: apartment)?|cable modem|laajakaista|taloyhtiolaajakaista|taloyhtionetti)$/,
  ],
  ['Flights', /^(?:helsinki airport|transfer at helsinki airport|finavia|flights?)$/],
  [
    'Job search',
    /^(?:english(?: speaking)? job|job (?:english|foreigners|hunt|hunting|applications?)|vacancies|tyopaikat)$/,
  ],
  [
    'Loan costs',
    /^(?:loan|loans|loan calculator|compare loans|instalments?|installments?|credit costs?|loan repayment|price of credit|todellinen vuosikorko|consumer credit)$/,
  ],
  [
    'Bank fraud',
    /^(?:(?:bank|card|credit card|banking|debit card) (?:scam|fraud)|(?:lost|stolen) (?:bank |credit |debit )?card|unauthori[sz]ed (?:charge|payment))$/,
  ],
  [
    'Bank complaint',
    /^(?:bank dispute|banking complaint|financial dispute|insurance dispute|dispute (?:a )?charge|wrong charge)$/,
  ],
  [
    'Home insurance',
    /^(?:tenant insurance|renters? insurance|insurance renters|kotivakuutus|vastuuvakuutus|liability insurance)$/,
  ],
  [
    'Bookkeeping basics',
    /^(?:(?:month end )?accountant (?:checklist|records)|month end accountant|expense receipts|kirjanpito)$/,
  ],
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
  [
    'Finnish email',
    /^(?:(?:write |send )?(?:finnish )?(?:email|message|letter)s?(?: template| templates| finnish| landlord| teacher| employer| seller)?|sahkoposti(?: malli)?)$/,
  ],
  [
    'Online shopping',
    /^(?:posti (?:text|sms|scam)|parcel scam|late delivery|online (?:orders?|returns?|refunds?)|return (?:order|parcel)|verkkokauppa)$/,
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
  const localHealth = phrase.match(
    /^(?:healthcare|health station|terveysasema) (helsinki|espoo|vantaa|turku|oulu|tampere)$/,
  )
  if (localHealth) {
    const city = localHealth[1]
    return [
      'Local healthcare',
      'Find a health station in ' + city[0].toUpperCase() + city.slice(1),
      '/cities/' + city + '/#health-station',
    ] as const
  }
  const alternative = taskPhrases.find(([, pattern]) => pattern.test(task) || pattern.test(phrase))?.[0]
  const shortcut = /^(bookkeeping|accounting|accountancy)( in finland)?$/i.test(query.trim())
    ? byName.get('Bookkeeping basics')
    : (byPhrase.get(phrase) ?? (alternative ? byName.get(alternative) : byPhrase.get(task)))
  const slug = shortcut?.[2].match(/^\/resources\/([^/?#]+)\//)?.[1]
  if (slug && publishedSlugs && !publishedSlugs.has(slug)) return
  return shortcut
}
