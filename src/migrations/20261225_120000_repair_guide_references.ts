import { sql, type MigrateUpArgs } from '@payloadcms/db-postgres'

// Destination first, followed by exact stale links observed in the public or seeded article.
// Keep these independent of future editorial changes to the seed data.
const routes: Record<string, string[]> = {
  'fishing-licence-finland': ['https://kalastusrajoitus.fi/', 'https://www.kalastusrajoitus.fi/'],
  'guide-employment-finding-work': [
    'https://www.workinfinland.com/en/open-jobs/',
    'https://www.workinfinland.com/en/find-a-job/',
    'https://www.workinfinland.com/en/wif/open-jobs/',
  ],
  'guide-entrepreneurship-accountancy': [
    'https://www.vero.fi/en/businesses-and-corporations/business-operations/setting-up-a-business/accounting-financial-year-tax-period/',
    'https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/',
  ],
  'guide-entrepreneurship-development-and-finance': [
    'https://www.businessfinland.fi/en/services/funding',
    'https://www.businessfinland.fi/en/for-finnish-customers/services',
    'https://www.businessfinland.fi/en/services',
  ],
  'guide-entrepreneurship-employer-information': [
    'https://www.suomi.fi/company/being-an-employer/employers-responsibilities',
    'https://www.suomi.fi/company/employing-people',
  ],
  'guide-finance-account': [
    'https://www.suomi.fi/guides/work-in-finland/when-you-arrive/things-that-help-you-to-settle',
    'https://www.kkv.fi/en/consumer-affairs/banking-and-insurance/',
  ],
  'guide-housing-financial-support-for-housing': [
    'https://www.kela.fi/housing-allowance',
    'https://www.kela.fi/housing-benefits',
  ],
  'guide-housing-furnished-apartments-in-finland': [
    'https://infofinland.fi/en/housing/rental-home',
    'https://www.suomi.fi/housing-and-everyday-life',
    'https://www.infofinland.fi/en/housing/housing-in-finland',
  ],
  'guide-housing-home-loans-in-finland': [
    'https://infofinland.fi/en/housing/buying-a-home',
    'https://www.finanssiala.fi/en/topics/housing-loans/',
    'https://www.infofinland.fi/en/housing/buying-a-home',
  ],
  'guide-housing-housing-and-utilities': [
    'https://infofinland.fi/en/housing/housing-in-finland',
    'https://www.suomi.fi/housing-and-everyday-life',
    'https://www.infofinland.fi/en/housing/housing-in-finland',
  ],
  'guide-housing-investment-property-in-finland': [
    'https://defmin.fi/en/licences-and-services/authorisation-to-non-eu-and-non-eea-buyers-to-buy-real-estate',
    'https://www.defmin.fi/en/administrative_branch/real_estate_purchases',
    'https://www.defmin.fi/en/licences_and_services/authorisation_to_non-eu_and_non-eea_buyers_to_buy_real_estate',
  ],
  'guide-housing-student-housing-in-finland': [
    'https://www.studyinfinland.fi/life-in-finland/accommodation',
    'https://www.studyinfinland.fi/life-in-finland/housing',
    'https://www.infofinland.fi/en/housing/student-housing',
  ],
  'guide-housing-tax-advantages-for-housing': [
    'https://www.vero.fi/en/individuals/property/',
    'https://www.vero.fi/en/individuals/housing/',
  ],
  'guide-living-in-finland-driving': [
    'https://www.traficom.fi/en/drivers-and-vehicles/driving-licenses/driving-finland-foreign-driving-licence',
    'https://www.traficom.fi/en/transport/road/drivers-and-vehicles',
    'https://www.traficom.fi/en/drivers-and-vehicles',
  ],
  'guide-living-in-finland-index': [
    'https://infofinland.fi/en/settling-in-finland',
    'https://www.infofinland.fi/en/living-in-finland',
    'https://www.infofinland.fi/en/home',
  ],
  'guide-living-in-finland-language-clubs-summer-camps': [
    'https://www.hel.fi/en/culture-and-leisure/things-to-do-in-helsinki/make-friends-and-find-hobbies',
    'https://www.oph.fi/en/education-and-qualifications/leisure-activities',
    'https://www.oph.fi/en/education-system',
  ],
  'guide-living-in-finland-public-healthcare': [
    'https://www.suomi.fi/guides/work-in-finland/when-you-arrive/check-what-support-and-health-services-you-can-receive-in-finland',
    'https://www.suomi.fi/health',
    'https://www.infofinland.fi/en/health/health-services-in-finland',
  ],
  'guide-living-in-finland-religion': [
    'https://finland.fi/life-society/a-guide-to-finnish-customs-and-manners/',
    'https://www.infofinland.fi/en/living-in-finland/religion-in-finland',
    'https://www.infofinland.fi/en/information-about-finland',
  ],
  'guide-living-in-finland-social-security': [
    'https://www.kela.fi/moving-to-finland',
    'https://www.kela.fi/in-english',
    'https://www.kela.fi/main-page',
  ],
  'guide-moving-to-finland-importing-and-customs': [
    'https://tulli.fi/en/individuals/moving/to-finland',
    'https://tulli.fi/en/moving',
    'https://www.infofinland.fi/en/moving-to-finland/moving-to-finland-checklist',
  ],
  'guide-moving-to-finland-international-movers': [
    'https://tulli.fi/en/individuals/moving',
    'https://www.suomi.fi/citizen/moving',
    'https://www.infofinland.fi/en/moving-to-finland',
  ],
  'guide-moving-to-finland-leaving-finland': [
    'https://www.suomi.fi/citizen/moving-and-traveling/migration/guide/notification-of-move',
    'https://www.suomi.fi/citizen/moving',
  ],
  'guide-moving-to-finland-registration': [
    'https://dvv.fi/en/foreigner-registration',
    'https://dvv.fi/en/foreigners-registration',
  ],
  'guide-moving-to-finland-storage-warehousing': [
    'https://www.kkv.fi/en/consumer-affairs/contracts/',
    'https://www.suomi.fi/citizen/moving',
    'https://www.infofinland.fi/en/moving-to-finland',
  ],
  'guide-moving-to-finland-work-and-residence-permits': [
    'https://migri.fi/en/information-for-employees',
    'https://migri.fi/en/working-in-finland',
    'https://migri.fi/en/coming-to-finland-for-work',
  ],
  'guide-shopping-in-finland-retailers': [
    'https://www.kkv.fi/en/consumer-affairs/marketing-sales-and-indicating-prices/',
    'https://www.kkv.fi/en/consumer-affairs/consumer-goods/',
  ],
  'guide-shopping-in-finland-sales': [
    'https://www.kkv.fi/en/consumer-affairs/marketing-sales-and-indicating-prices/',
    'https://www.kkv.fi/en/consumer-affairs/consumer-goods/',
  ],
  'guide-telecommunications-and-media-index': [
    'https://www.traficom.fi/en/telephone-and-broadband',
    'https://www.traficom.fi/en/communications',
  ],
  'guide-telecommunications-and-media-isp': [
    'https://www.traficom.fi/en/telephone-and-broadband/telephone-and-broadband-users',
    'https://www.traficom.fi/en/communications/broadband-and-telephone',
    'https://www.traficom.fi/en/telephone-and-broadband',
  ],
  'guide-telecommunications-and-media-telephone': [
    'https://www.traficom.fi/en/telephone-and-broadband/telephone-and-broadband-users/subscriber-connection-agreement',
    'https://www.traficom.fi/en/communications/phone-and-broadband-services',
    'https://www.traficom.fi/en/telephone-and-broadband/telephone-and-broadband-users',
  ],
  'guide-telecommunications-and-media-television': [
    'https://www.traficom.fi/en/tv-and-radio',
    'https://www.traficom.fi/en/communications/tv-and-radio',
    'https://www.traficom.fi/en/tv-and-radio/tv-and-radio-consumers',
  ],
  'guide-travel-finland-car-hire': [
    'https://www.traficom.fi/en/drivers-and-vehicles',
    'https://www.traficom.fi/en/transport/road/drivers-and-vehicles',
  ],
}

type LinkNode = { type?: string; fields?: { url?: string }; children?: LinkNode[] }

function repair(node: LinkNode, [target, ...previous]: string[]): boolean {
  let changed = false
  if (node.type === 'link' && node.fields?.url && previous.includes(node.fields.url)) {
    node.fields.url = target
    changed = true
  }
  for (const child of node.children ?? []) {
    if (repair(child, [target, ...previous])) changed = true
  }
  return changed
}

export async function up({ payload, req, db }: MigrateUpArgs) {
  const { docs } = await payload.find({
    collection: 'articles',
    draft: true,
    depth: 0,
    pagination: false,
    req,
    where: { slug: { in: Object.keys(routes) } },
  })
  for (const article of docs) {
    // Never publish pending revisions just to fix a link.
    if (article._status !== 'published') continue
    // The following import replaces the two stock guides in full. An older
    // comparison draft cannot be published without all its required new fields.
    if (
      !article.arrival?.providersTitle &&
      [
        'guide-housing-furnished-apartments-in-finland',
        'guide-moving-to-finland-international-movers',
      ].includes(article.slug)
    )
      continue
    const rule = routes[article.slug]
    const content = structuredClone(article.content)
    const rewrite = repair(content.root, rule)
    const override = article.officialLink && rule.slice(1).includes(article.officialLink)
    if (!rewrite && !override) continue
    await payload.update({
      collection: 'articles',
      id: article.id,
      req,
      draft: false,
      data: { ...(rewrite ? { content } : {}), ...(override ? { officialLink: rule[0] } : {}) },
    })
  }
  await db.execute(sql`
    UPDATE businesses_categories SET label='Beauty & personal care'
      WHERE label='Trades' AND _parent_id IN (SELECT id FROM businesses WHERE slug='alstudio-barbershop');
    UPDATE businesses SET website=NULL
      WHERE slug='vitaldon-therapy' AND website='https://www.vitaldon.com/';
    UPDATE practice_groups SET url='https://www.hel.fi/en/culture-and-leisure/libraries-in-helsinki'
      WHERE url='https://www.hel.fi/en/culture-and-leisure/library-events-for-adults';
  `)
}

// Forward-only corrections. Older published article versions remain in Payload.
export async function down() {}
