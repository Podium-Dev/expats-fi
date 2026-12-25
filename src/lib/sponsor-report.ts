import { validDay } from './guide-listings'
import type { ActivityRow } from './provider-activity'

export type SponsorWindow = { start: string; end: string }
export function sponsorWindow(start: unknown, end: unknown, today: string): SponsorWindow | null {
  if (!validDay(start) || !validDay(end) || start > end || start > today || start < '0001-01-01') return null
  return { start, end: end > today ? today : end }
}

export function selectWindow(bounds: SponsorWindow, from: unknown, to: unknown): SponsorWindow | null {
  if (from === undefined && to === undefined) return bounds
  if (!validDay(from) || !validDay(to) || from > to || from < bounds.start || to > bounds.end) return null
  return { start: from, end: to }
}

type DailyClicks = { day: string; button: number; details: number }
export function dailyClicks(rows: ActivityRow[], providerId: number, guideId: number, period: SponsorWindow) {
  const days = new Map<string, DailyClicks>()
  let button = 0,
    details = 0
  for (const r of rows) {
    if (
      r.placement !== 'sponsored' ||
      r.providerId !== providerId ||
      r.guideId !== guideId ||
      r.day < period.start ||
      r.day > period.end
    )
      continue
    const item = days.get(r.day) ?? { day: r.day, button: 0, details: 0 }
    item[r.action] += Number(r.clicks)
    if (r.action === 'details') details += Number(r.clicks)
    else button += Number(r.clicks)
    days.set(r.day, item)
  }
  return {
    days: Array.from(days.values()).sort((a, b) => a.day.localeCompare(b.day)),
    button,
    details,
    total: button + details,
  }
}
