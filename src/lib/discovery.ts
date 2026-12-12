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
}
export function normalizeSearch(text: string) {
  return (
    text
      .toLowerCase()
      .replace(/day care/g, 'daycare')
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
  if (!q.split(' ').every((t) => all.has(t) || [...all].some((w) => t.length >= 4 && w.startsWith(t)))) return 0
  return (
    (heading === q ? 100 : heading.includes(q) ? 50 : 1) +
    q.split(' ').reduce((n, t) => n + (terms.has(t) ? 12 : all.has(t) ? 3 : 0), 0)
  )
}
export const shortcuts = [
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
  ['Residence permit', 'Immigration and permits', '/resources/?category=Immigration%20%26%20permits#resource-library'],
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
export function shortcutFor(query: string) {
  return shortcuts.find(([key]) => normalizeSearch(key) === normalizeSearch(query))
}
