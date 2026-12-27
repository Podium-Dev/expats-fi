import guideTopics from '../data/guide-topics.json'

// Group connected reader tasks within each category. Only the already published
// articles supplied by the page can produce a card, even when a slug changes.
const topics = [
  ...guideTopics,
  ['parking-helsinki', 'winter-tyres-finland', 'buying-used-car-finland', 'speeding-traffic-fines-finland', 'guide-living-in-finland-driving'],
  ['guide-moving-to-finland-citizenship', 'yki-test-finland-2027', 'guide-moving-to-finland-work-and-residence-permits'],
  ['divorce-finland', 'getting-married-finland'],
  ['daycare-winter-clothes-finland', 'school-holidays-finland-by-city-2027', 'guide-living-in-finland-preschools-kindergartens'],
  ['guide-living-in-finland-seasons', 'northern-lights-finland-helsinki', 'everyones-rights-finland', 'pikkujoulu-finland'],
  [
    'guide-housing-furnished-apartments-in-finland',
    'guide-housing-corporate-accommodation-in-finland',
    'guide-housing-project-accommodation-in-finland',
    'guide-housing-housing-and-utilities',
    'how-a-finnish-flat-works',
    'guide-housing-student-housing-in-finland',
  ],
  [
    'guide-housing-buying-property-in-finland',
    'guide-housing-home-loans-in-finland',
    'guide-housing-estate-agents-in-finland',
    'right-of-occupancy-homes-finland',
    'guide-housing-real-estate-terms',
    'guide-housing-selling-property-in-finland',
    'guide-housing-investment-property-in-finland',
    'guide-housing-tax-advantages-for-housing',
  ],
  [
    'guide-moving-to-finland-international-movers',
    'guide-moving-to-finland-importing-and-customs',
    'guide-moving-to-finland-storage-warehousing',
    'guide-moving-to-finland-relocation-services',
    'guide-moving-to-finland-registration',
    'guide-moving-to-finland-address-and-postal-services',
  ],
  [
    'english-speaking-accountants-finland',
    'guide-entrepreneurship-accountancy',
    'guide-entrepreneurship-establishing',
    'guide-entrepreneurship-taxation',
    'guide-entrepreneurship-lawyers',
    'guide-entrepreneurship-employer-information',
    'guide-entrepreneurship-development-and-finance',
    'guide-entrepreneurship-business-space',
    'guide-entrepreneurship-accounting-and-auditing-firms',
    'guide-entrepreneurship-electronic-financial-management',
  ],
  [
    'guide-shopping-in-finland-sales-tax',
    'guide-shopping-in-finland-sales',
    'second-hand-shopping-flea-markets-helsinki',
    'guide-shopping-in-finland-loyalty-cards',
    'guide-shopping-in-finland-groceries',
    'guide-shopping-in-finland-retailers',
    'guide-shopping-in-finland-online-shopping',
  ],
]

export function relatedGuides<T extends { slug: string }>(
  slug: string,
  published: T[],
  nextSteps: ReadonlyArray<{ href: string }>,
) {
  const bySlug = new Map(published.map((article) => [article.slug, article]))
  bySlug.delete(slug)
  for (const { href } of nextSteps) {
    const linked = href.match(/^\/resources\/([^/?#]+)(?:[/?#]|$)/)?.[1]
    if (linked) bySlug.delete(linked)
  }
  const topic = topics.find((group) => group.includes(slug)) ?? []
  const start = published.findIndex((article) => article.slug === slug) + 1
  const result: T[] = []
  // Keep the existing circular date order for the remaining places.
  for (const key of [
    ...topic,
    ...published.slice(start).map((a) => a.slug),
    ...published.slice(0, start).map((a) => a.slug),
  ]) {
    const article = bySlug.get(key)
    if (!article) continue
    bySlug.delete(key)
    result.push(article)
    if (result.length === 3) break
  }
  return result
}
