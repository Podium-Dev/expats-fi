import { helsinkiDateKey } from './events'
import { guideKind } from './guide-listings'

export type ProviderClick = {
  providerId: number
  guide: string
  placement: 'sponsored' | 'editorial'
  action: 'button' | 'details'
}
export type ActivityRow = {
  day: string
  name: string
  title: string
  placement: ProviderClick['placement']
  action: ProviderClick['action']
  clicks: number
  providerId: number
  guideId: number
}
export function parseProviderClick(input: unknown): ProviderClick | null {
  if (!input || typeof input !== 'object' || Array.isArray(input) || Object.keys(input).length !== 4)
    return null
  const { providerId, guide, placement, action } = input as Partial<ProviderClick>
  if (
    typeof providerId !== 'number' ||
    !Number.isSafeInteger(providerId) ||
    providerId < 1 ||
    providerId > 2147483647
  )
    return null
  if (typeof guide !== 'string' || !guideKind(guide)) return null
  if (placement !== 'editorial' && placement !== 'sponsored') return null
  if (action !== 'button' && action !== 'details') return null
  return { providerId, guide, placement, action }
}

export function reportingDays(days: 30 | 90, now = new Date()) {
  const today = helsinkiDateKey(now)
  const start = new Date(today + 'T12:00:00Z')
  start.setUTCDate(start.getUTCDate() - days + 1)
  return { start: start.toISOString().slice(0, 10), today }
}

export function activitySummary(rows: ActivityRow[]) {
  const summary = new Map<
    string,
    Pick<ActivityRow, 'name' | 'title' | 'placement' | 'providerId' | 'guideId'> & {
      button: number
      details: number
    }
  >()
  for (const { providerId, guideId, placement, name, title, action, clicks } of rows) {
    const key = [providerId, guideId, placement].join('/')
    const item = summary.get(key) ?? { providerId, guideId, placement, name, title, button: 0, details: 0 }
    item[action] += Number(clicks)
    summary.set(key, item)
  }
  return Array.from(summary.values()).sort(
    (a, b) =>
      a.title.localeCompare(b.title, 'en') ||
      a.name.localeCompare(b.name, 'en') ||
      a.placement.localeCompare(b.placement),
  )
}

function cell(value: string | number) {
  if (typeof value === 'number') return String(value)
  const text = value.replace(/[\r\n\t]/g, ' ').replaceAll('"', '""')
  const safe = /^[\s\uFEFF]*[=+@-]/.test(text) ? "'" + text : text
  return '"' + safe + '"'
}

export function activityCsv(rows: ActivityRow[]) {
  const lines = [
    [
      'Helsinki day',
      'Guide ID',
      'Current guide title',
      'Provider ID',
      'Current provider name',
      'Placement at click',
      'Link',
      'Clicks',
    ],
    ...rows.map((row) => [
      row.day,
      row.guideId,
      row.title,
      row.providerId,
      row.name,
      row.placement,
      row.action,
      row.clicks,
    ]),
  ]
  return '\uFEFF' + lines.map((row) => row.map(cell).join(',')).join('\r\n') + '\r\n'
}
