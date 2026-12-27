import everydaylifeIndex from '../data/editions/everydaylife-index.json'
import practicalIndex from '../data/editions/practical-index.json'
import ykiIndex from '../data/editions/yki-index.json'
import type { Article } from '@/payload-types'

export const checklistTitles: Record<string, string> = {
  ...everydaylifeIndex.checklists,
  ...practicalIndex.checklists,
  ...ykiIndex.checklists,
  'guide-living-in-finland-index': 'Local contacts for your first week',
  'guide-living-in-finland-language-clubs-summer-camps': 'Questions for a camp organiser',
  'guide-living-in-finland-religion': 'First visit to a local group',
  'guide-living-in-finland-city-by-city': 'Before choosing a neighbourhood',
  'guide-employment-index': 'First job handover',
  'guide-entrepreneurship-index': 'First client and invoice',
  'guide-finance-index': 'First payday and bills',
  'guide-telecommunications-and-media-index': 'Phone and internet setup',
  'guide-telecommunications-and-media-television': 'TV and streaming checks',
  'guide-travel-finland-index': 'Compare two journeys',
  'guide-travel-finland-finnish-travel-agencies': 'Travel booking records',
  'guide-travel-finland-cruises': 'Ferry booking details',
  'guide-travel-finland-flights': 'Early flight plan',
  'guide-travel-finland-car-hire': 'Car rental pickup and return',
  'guide-shopping-in-finland-index': 'Before paying for a purchase',
  'guide-living-in-finland-public-healthcare': 'Routine appointment call sheet',
  'guide-living-in-finland-seasons': 'First icy morning',
  'guide-shopping-in-finland-online-shopping': 'Your order and return records',
  'guide-entrepreneurship-accountancy': 'Monthly bookkeeping handover',
  'guide-finance-loans': 'Credit offer checks',
  'guide-finance-insurance': 'Home insurance questions',
  'guide-finance-disputes': 'Your complaint records',
  'guide-living-in-finland-tax': 'Before changing your tax card',
  'guide-employment-employment-services': 'Jobseeker registration',
  'guide-employment-wages-conditions': 'Your first payday',
  'guide-employment-employment-contract': 'Employment offer checklist',
  'guide-employment-employment-law-and-disputes': 'Workplace records for an adviser',
  'guide-employment-unions': 'Union and fund membership questions',
  'guide-moving-to-finland-work-and-residence-permits': 'Permit questions for your employer',
  'guide-moving-to-finland-registration': 'Your DVV appointment',
  'guide-moving-to-finland-address-and-postal-services': 'On the day you get the keys',
  'guide-living-in-finland-social-security': 'Your first Kela application',
  'guide-entrepreneurship-establishing': 'Before your first invoice',
  'guide-entrepreneurship-business-space': 'Your commercial property viewing',
  'guide-entrepreneurship-development-and-finance': 'Prepare for a funding meeting',
  'guide-entrepreneurship-taxation': 'Business tax checks before billing',
  'guide-entrepreneurship-employer-information': 'First payroll handover',
  'guide-entrepreneurship-accounting-and-auditing-firms': 'Questions for an accounting firm',
  'guide-entrepreneurship-electronic-financial-management': 'Before sending a verkkolasku',
  'guide-shopping-in-finland-loyalty-cards': 'Compare the benefits you will use',
  'guide-shopping-in-finland-retailers': 'Plan a trip to the shops',
  'guide-shopping-in-finland-sales': 'Before paying a sale price',
  'guide-shopping-in-finland-sales-tax': 'Check a Finnish receipt',
  'guide-employment-finding-work': 'Before sending your application',
  'guide-employment-foreign-qualifications': 'Before paying for a recognition decision',
  'guide-employment-finnish-labour-market': 'A one-week vacancy survey',
  'guide-employment-eures-employment-service': 'Your questions for an EURES adviser',
  'guide-housing-buying-property-in-finland': 'Before making an offer',
  'guide-housing-home-loans-in-finland': 'Questions for your mortgage meeting',
  'guide-housing-tax-advantages-for-housing': 'Home tax records to keep',
  'guide-housing-investment-property-in-finland': 'Before buying a rental flat',
  'guide-housing-estate-agents-in-finland': 'Estate agent quote comparison',
  'guide-housing-selling-property-in-finland': 'Home sale handover',
  'guide-housing-financial-support-for-housing': 'Housing support application notes',
  'guide-living-in-finland-private-healthcare': 'Private appointment price check',
  'guide-moving-to-finland-citizenship': 'Before applying for Finnish citizenship',
  'guide-travel-finland-public-transport': 'Before you leave Helsinki Airport',
  'guide-telecommunications-and-media-isp': 'Home internet setup',
  'guide-moving-to-finland-leaving-finland': 'Moving away from Finland',
  'guide-housing-corporate-accommodation-in-finland': 'Employee accommodation approval',
  'guide-housing-project-accommodation-in-finland': 'Crew accommodation handover',
  'guide-moving-to-finland-importing-and-customs': 'Household shipment paperwork',
  'guide-moving-to-finland-storage-warehousing': 'Storage handover checklist',
  'guide-entrepreneurship-lawyers': 'Questions for a first legal appointment',
  'guide-living-in-finland-driving': 'Foreign licence exchange appointment',
  'guide-housing-housing-and-utilities': 'Electricity contract call sheet',
  'guide-housing-student-housing-in-finland': 'Student housing backup plan',
  'guide-finance-account': 'First bank appointment',
  'guide-telecommunications-and-media-telephone': 'Prepaid SIM shopping list',
}

export type ChecklistItem = { heading: string; body: string }

// Only a simple two-part list can be turned into controls without losing rich content.
// Edited lists with links, markup or nesting continue to use Payload's original renderer.
export function articleChecklist(slug: string, content: Article['content']) {
  const title = checklistTitles[slug]
  if (!title) return null
  const nodes = content.root.children
  const index = nodes.findIndex((n) => n.type === 'list' && n.tag === 'ul' && n.listType === 'bullet')
  const list = nodes[index]?.children
  if (!Array.isArray(list) || list.length < 2) return null
  const items: ChecklistItem[] = []
  for (const item of list) {
    if (item?.type !== 'listitem' || !Array.isArray(item.children) || item.children.length !== 2) return null
    const [label, copy] = item.children
    if (
      label?.type !== 'text' ||
      copy?.type !== 'text' ||
      label.format !== 1 ||
      copy.format !== 0 ||
      typeof label.text !== 'string' ||
      typeof copy.text !== 'string'
    )
      return null
    items.push({ heading: label.text, body: copy.text.trim() })
  }
  return { title, items, index }
}

export function checklistText(title: string, items: ChecklistItem[], done: number[], link: string) {
  return [
    title,
    ...items.map(({ heading, body }, i) => (done.includes(i) ? '[x] ' : '[ ] ') + heading + ' ' + body),
    link,
  ].join('\n\n')
}
