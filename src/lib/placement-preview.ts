import type { GuideProvider } from '../payload-types'
import { activeListings, validDay, placementState, validDestination } from './guide-listings'

export function previewDay(row: GuideProvider, today: string, requested: unknown) {
  if (validDay(requested) && requested >= '0001-01-01') return requested
  return row.placement === 'sponsored' && validDay(row.startsOn) && row.startsOn > today
    ? row.startsOn
    : today
}

// Only the selected row is substituted. Other drafts stay out of the preview.
export function previewListings(row: GuideProvider, published: GuideProvider[], day: string) {
  const at = new Date(day + 'T12:00:00Z')
  const candidate: GuideProvider = { ...row, _status: 'published' }
  const state = placementState(candidate, at)
  const reasons: string[] = []
  if (![row.name, row.focus, row.description, row.ask, row.buttonLabel].every((value) => value?.trim()))
    reasons.push('Complete the name, focus, description, reader question and button label.')
  if (!validDestination(row.url) || (row.detailsUrl && !validDestination(row.detailsUrl)))
    reasons.push('Check the main link and any service details link. Use full HTTPS addresses.')
  if (!Number.isFinite(row.position) || row.position < 1) reasons.push('Set the position to 1 or higher.')
  if (state === 'Missing dates') reasons.push('Choose a placement and check both booking dates.')
  if (state === 'Paused') reasons.push('This listing is paused.')
  if (state === 'Scheduled') reasons.push('The booking has not started yet.')
  if (state === 'Expired') reasons.push('The last sponsored day has passed.')
  const others = published.filter(
    (p) => p.id !== row.id && p.guide === row.guide && p._status === 'published',
  )
  const cards = activeListings(reasons.length ? others : [...others, candidate], at)
  const visible = cards.some((p) => p.id === row.id)
  const otherCards = cards.filter((p) => p.id !== row.id)
  const warnings: string[] = []
  if (visible) {
    const same = (name: string) => name.toLowerCase().replace(/\s+/g, ' ').trim()
    if (otherCards.some((p) => same(p.name) === same(row.name)))
      warnings.push('This name appears twice in the guide.')
    const shared = otherCards.filter((p) => p.placement === 'sponsored')
    if (row.placement === 'sponsored' && shared.length)
      warnings.push(
        'Also sponsored on this day — ' + shared.map((p) => p.name).join(', ') + '. Check the agreed terms.',
      )
  }
  return { cards, visible, reasons, warnings }
}
