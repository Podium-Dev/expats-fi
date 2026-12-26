import type { Article } from '@/payload-types'
import { articleChecklist } from './article-checklists'
import { guideSlugs } from './guide-listings'

type Entry = { name: string; description: string; path: string; guide?: string; interactive?: boolean }
type Section = { id: string; title: string; items: Entry[] }
const guideTool = (name: string, description: string, guide: string, id: string): Entry => ({
  name,
  description,
  path: '/resources/' + guide + '/#' + id,
  guide,
  interactive: true,
})
const sections: Section[] = [
  {
    id: 'money',
    title: 'Pay and prices',
    items: [
      guideTool(
        'Tax card income limit',
        'Add up pay from several jobs and check your remaining annual income limit.',
        'guide-living-in-finland-tax',
        'income-ceiling',
      ),
      guideTool(
        'Finnish VAT calculator',
        'Add VAT to a quote or find the tax already included in a receipt.',
        'guide-entrepreneurship-taxation',
        'vat',
      ),
      guideTool(
        'Loan repayments',
        'Compare equal monthly payments, setup fees and total borrowing costs.',
        'guide-finance-loans',
        'repayments',
      ),
      guideTool(
        'Accountant fees',
        'Compare two offers including software, year-end work and setup fees.',
        guideSlugs.accounts,
        'compare',
      ),
    ],
  },
  {
    id: 'moving',
    title: 'Moving and housing',
    items: [
      {
        name: 'Moving budget',
        description: 'Plan the cash you will need when you arrive in Finland.',
        path: '/start-here/moving-to-finland-cost-calculator/',
      },
      guideTool(
        'International movers',
        'Compare two quotes and check which costs still need confirming.',
        guideSlugs.move,
        'compare',
      ),
      guideTool(
        'Furnished apartments',
        'Compare nightly rates, deposits and the full cost of a stay.',
        guideSlugs.stay,
        'compare',
      ),
      guideTool(
        'Relocation services',
        'Compare packages, optional tasks and extra charges.',
        guideSlugs.relocation,
        'compare',
      ),
      guideTool(
        'Rent and commuting',
        'Compare two flats by travel time, ticket price and monthly costs.',
        'guide-living-in-finland-city-by-city',
        'commute',
      ),
      guideTool(
        'Apartment buying costs',
        'Work out the debt-free price, estimated transfer tax and monthly charges.',
        'guide-housing-buying-property-in-finland',
        'housing-costs',
      ),
      guideTool(
        'Finnish housing adverts',
        'Look up the terms and abbreviations in a property listing.',
        'guide-housing-real-estate-terms',
        'read-ad',
      ),
      guideTool(
        'Project accommodation',
        'Plan rooms for colleagues travelling together.',
        'guide-housing-project-accommodation-in-finland',
        'room-plan',
      ),
    ],
  },
  {
    id: 'everyday',
    title: 'Daily life',
    items: [
      guideTool(
        'Helsinki Airport transport',
        'Check your route, ticket zones and the questions to ask for a late arrival.',
        'guide-travel-finland-public-transport',
        'airport-plan',
      ),
      guideTool(
        'Internet at home',
        'Write to the landlord about broadband in Finnish or English.',
        'guide-telecommunications-and-media-isp',
        'ask-landlord',
      ),
      {
        name: 'Finnish email templates',
        description: 'Copy a message and check the English translation before sending it.',
        path: '/learn-finnish/email-templates/',
      },
      {
        name: 'Food label dictionary',
        description: 'Find a Finnish grocery item by its English name or the word on the packet.',
        path: '/lost-in-the-aisles/',
      },
    ],
  },
  {
    id: 'dates',
    title: 'Dates and daylight',
    items: [
      guideTool(
        'Daylight by city',
        'Compare sunrise, sunset and hours of light for a date you choose.',
        'guide-living-in-finland-seasons',
        'daylight',
      ),
      {
        name: 'Public holidays in 2027',
        description: 'Check weekday holidays and download a calendar for Finland.',
        path: '/finnish-year/public-holidays-2027/',
      },
      {
        name: 'School holidays in 2027',
        description: 'Choose from six city calendars and check term dates before booking travel.',
        path: '/family/school-holidays-2027/',
      },
      {
        name: 'Events by date',
        description: 'Find an upcoming event and add a session to your calendar.',
        path: '/events/',
      },
    ],
  },
]

type Source = Pick<Article, 'slug' | 'content'> & {
  arrival?: Pick<NonNullable<Article['arrival']>, 'providersTitle'> | null
}

export function toolDirectory(articles: Source[]) {
  const bySlug = new Map(articles.map((a) => [a.slug, a]))
  const groups = sections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        if (!item.guide) return true
        const article = bySlug.get(item.guide)
        if (!article) return false
        return !item.path.endsWith('#compare') || Boolean(article.arrival?.providersTitle)
      }),
    }))
    .filter((section) => section.items.length)
  const lists = articles
    .flatMap((a) => {
      const list = articleChecklist(a.slug, a.content)
      return list
        ? [{ name: list.title, path: '/resources/' + a.slug + '/#checklist', count: list.items.length }]
        : []
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'en'))
  return { groups, lists }
}
