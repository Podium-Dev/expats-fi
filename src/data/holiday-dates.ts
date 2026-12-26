export const holidayPath = '/finnish-year/public-holidays-2027/'
export const schoolsPath = '/family/school-holidays-2027/'
export const datesChecked = '2026-12-26'
export const almanacUrl = 'https://almanakka.helsinki.fi/ajankohtaista/arkivapaat-2027'
export const holidayNamesUrl = 'https://kalenterissa.fi/pyhapaivat/2027'
export const bankUrl = 'https://www.suomenpankki.fi/en/money-and-payments/bank-holidays/'
export const holidaysUrl = 'https://infofinland.fi/en/information-about-finland/finnish-holidays'
export const tampereDecision =
  'https://www.tampere.fi/ajankohtaista/2026/10/27/huoltajien-toive-koulujen-myohemmasta-aloituksesta-toteutuu-ensi'
export const termSource = 'https://www.oph.fi/fi/uutiset/2026/koulujen-tyo-ja-loma-ajat-lukuvuonna-2026-2027'

export const holidays = [
  ['01-01', 'New Year’s Day', 'Uudenvuodenpäivä', 'uusivuosi'],
  ['01-06', 'Epiphany', 'Loppiainen'],
  ['03-26', 'Good Friday', 'Pitkäperjantai', 'paasiainen'],
  ['03-28', 'Easter Sunday', 'Pääsiäispäivä', 'paasiainen'],
  ['03-29', 'Easter Monday', 'Toinen pääsiäispäivä', 'paasiainen'],
  ['05-01', 'May Day', 'Vappu', 'vappu'],
  ['05-06', 'Ascension Day', 'Helatorstai'],
  ['05-16', 'Pentecost', 'Helluntai'],
  ['06-25', 'Midsummer Eve', 'Juhannusaatto', 'juhannus', 'eve'],
  ['06-26', 'Midsummer Day', 'Juhannuspäivä', 'juhannus'],
  ['11-06', 'All Saints’ Day', 'Pyhäinpäivä', 'pyhainpaiva'],
  ['12-06', 'Independence Day', 'Itsenäisyyspäivä', 'itsenaisyyspaiva'],
  ['12-24', 'Christmas Eve', 'Jouluaatto', 'joulu', 'eve'],
  ['12-25', 'Christmas Day', 'Joulupäivä', 'joulu'],
  ['12-26', 'Boxing Day', 'Tapaninpäivä', 'joulu'],
].map(([day, english, finnish, guide, type]) => {
  const date = '2027-' + day
  const weekday = new Date(date).getUTCDay()
  return { date, english, finnish, guide, eve: type === 'eve', weekend: weekday === 0 || weekday === 6 }
})

export type SchoolDates = {
  slug: string
  name: string
  source: string
  springStart: string
  winter: [string, string]
  autumnStart: string
  autumn: [string, string]
  christmas: [string, string]
  note: string
}

const common = {
  springStart: '2027-01-07',
  winter: ['2027-02-22', '2027-02-26'],
  autumnStart: '2027-08-11',
  autumn: ['2027-10-18', '2027-10-22'],
  christmas: ['2027-12-23', '2028-01-07'],
} satisfies Partial<SchoolDates>

export const schoolYears: SchoolDates[] = [
  {
    ...common,
    slug: 'helsinki',
    name: 'Helsinki',
    source: 'https://www.hel.fi/en/childhood-and-education/school-term-dates-and-holidays',
    note: 'The Friday after Ascension Day is listed as a holiday for pre-primary education. Check the school’s own calendar before assuming an older sibling has the same day off.',
  },
  {
    ...common,
    slug: 'espoo',
    name: 'Espoo',
    source:
      'https://www.espoo.fi/en/childcare-and-education/term-dates-and-holidays-schools-and-early-childhood-education',
    note: 'Espoo allows a school to move one working day to a Saturday. Check the school’s notices for a replacement day.',
  },
  {
    ...common,
    slug: 'vantaa',
    name: 'Vantaa',
    source: 'https://www.vantaa.fi/en/education-and-learning/school-terms-and-vacations',
    note: 'These are the dates for Finnish-speaking basic schools. The city also publishes dates for Swedish-speaking schools, pre-primary groups and upper secondary students.',
  },
  {
    ...common,
    slug: 'tampere',
    name: 'Tampere',
    source: 'https://www.tampere.fi/en/education/comprehensive-education/school-year-and-holidays',
    springStart: '2027-01-11',
    winter: ['2027-03-01', '2027-03-05'],
    christmas: ['2027-12-23', '2028-01-09'],
    note: 'The school Easter break starts on Thursday 25 March, a day before Good Friday. Tampere revised its autumn start to Wednesday 11 August. Check the decision below if you see an earlier date elsewhere.',
  },
  {
    ...common,
    slug: 'turku',
    name: 'Turku',
    source: 'https://www.turku.fi/en/basic-education/work-and-holiday-periods-school-year',
    winter: ['2027-02-22', '2027-02-28'],
    autumn: ['2027-10-18', '2027-10-24'],
    christmas: ['2027-12-23', '2028-01-09'],
    note: 'Turku includes the weekend at the end of both the winter and autumn breaks. The last day of the summer holiday is Tuesday 10 August.',
  },
  {
    ...common,
    slug: 'oulu',
    name: 'Oulu',
    source: 'https://www.ouka.fi/en/studying-basic-education/schools-terms-and-holidays',
    winter: ['2027-03-08', '2027-03-12'],
    autumn: ['2027-10-25', '2027-10-29'],
    note: 'Oulu lists Friday 7 May as a school holiday after Ascension Day. Autumn break falls in week 43, a week later than in the other five cities here.',
  },
]

export type DayRecord = { title: string; start: string; end: string }
export function schoolDates(city: SchoolDates): DayRecord[] {
  return [
    { title: 'Spring term begins', start: city.springStart, end: city.springStart },
    { title: 'Winter break', start: city.winter[0], end: city.winter[1] },
    { title: 'Spring term ends', start: '2027-06-05', end: '2027-06-05' },
    { title: 'Autumn term begins', start: city.autumnStart, end: city.autumnStart },
    { title: 'Autumn break', start: city.autumn[0], end: city.autumn[1] },
    { title: 'Christmas break', start: city.christmas[0], end: city.christmas[1] },
  ]
}
