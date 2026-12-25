import { helsinkiDateKey } from './events'
import type { GuideProvider } from '@/payload-types'
import type { GuideKind } from './arrival-quotes'

export type ComparisonKind = GuideKind | 'accounts' | 'relocation'
export const guideSlugs: Record<ComparisonKind, string> = {
  move: 'guide-moving-to-finland-international-movers',
  stay: 'guide-housing-furnished-apartments-in-finland',
  accounts: 'english-speaking-accountants-finland',
  relocation: 'guide-moving-to-finland-relocation-services',
}

export function guideKind(slug?: string): ComparisonKind | null {
  return (Object.keys(guideSlugs) as ComparisonKind[]).find((k) => guideSlugs[k] === slug) ?? null
}

export function validDestination(value: unknown, internal = false) {
  if (
    typeof value !== 'string' ||
    /[\s\\]/.test(value) ||
    Array.from(value).some((c) => c.charCodeAt(0) < 32)
  )
    return false
  if (internal && /^\/(?!\/)/.test(value)) return true
  if (!/^https:\/\/[^/]/i.test(value)) return false
  try {
    const url = new URL(value)
    return Boolean(url.hostname && !url.username && !url.password)
  } catch {
    return false
  }
}

export function validDay(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(value)) return false
  const day = new Date(value + 'T00:00:00Z')
  return Number.isFinite(day.valueOf()) && day.toISOString().slice(0, 10) === value
}

export function placementState(
  row: Pick<GuideProvider, '_status' | 'paused' | 'placement' | 'startsOn' | 'endsOn'>,
  now = new Date(),
) {
  if (row._status !== 'published') return 'Draft'
  if (row.paused) return 'Paused'
  if (row.placement === 'editorial') return 'Editorial'
  const { startsOn, endsOn } = row
  if (row.placement !== 'sponsored' || !validDay(startsOn) || !validDay(endsOn) || endsOn < startsOn)
    return 'Missing dates'
  const today = helsinkiDateKey(now)
  return today < startsOn ? 'Scheduled' : today > endsOn ? 'Expired' : 'Sponsored'
}

export function activeListings(rows: GuideProvider[], now = new Date()) {
  return rows
    .filter((row) => {
      const state = placementState(row, now)
      return (
        (state === 'Sponsored' || state === 'Editorial') &&
        validDestination(row.url) &&
        (!row.detailsUrl || validDestination(row.detailsUrl))
      )
    })
    .sort((a, b) => a.position - b.position || a.name.localeCompare(b.name, 'en') || a.id - b.id)
}
