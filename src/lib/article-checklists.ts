import type { Article } from '@/payload-types'

export const checklistTitles: Record<string, string> = {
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
