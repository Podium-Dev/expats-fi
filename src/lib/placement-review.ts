import type { Article, GuideProvider } from '@/payload-types'
import { displayDate } from './display-date'
import { helsinkiDateKey } from './events'
import { activeListings, guideKind, placementState, validDay } from './guide-listings'

type Parent = Pick<Article, 'id' | 'title' | 'slug' | '_status'>
const guideId = (row: GuideProvider) => (typeof row.guide === 'number' ? row.guide : row.guide?.id)
const dayNumber = (day: string) => Date.parse(day + 'T00:00:00Z') / 86400000

export function reviewPlacements(
  articles: Parent[],
  current: GuideProvider[],
  latest: GuideProvider[],
  now = new Date(),
) {
  const today = helsinkiDateKey(now)
  const parents = new Map(
    articles.filter((a) => guideKind(a.slug) && a._status === 'published').map((a) => [a.id, a]),
  )
  const live = current.filter((r) => r._status === 'published')
  const drafts = latest.filter((r) => r._status === 'draft')
  const visible = activeListings(live, now).filter((r) => parents.has(guideId(r)))
  const visibleIds = new Set(visible.map((r) => r.id))
  const warnings: { id: number; name: string; message: string }[] = []
  const dates: { id: number; name: string; guide: string; state: string; date: string; days: number }[] = []
  const names = new Set<string>()
  const warningsFor = (r: GuideProvider, message: string) =>
    warnings.push({ id: r.id, name: r.name || 'Untitled provider', message })
  for (const row of live) {
    const state = placementState(row, now)
    const parent = parents.get(guideId(row))
    if (state === 'Paused' || state === 'Expired') continue
    if (state === 'Missing dates') {
      warningsFor(row, 'Check the booking dates. This listing is hidden.')
      continue
    }
    if (!parent) {
      warningsFor(row, 'The guide is unavailable. This listing is hidden.')
      continue
    }
    if (state !== 'Scheduled' && !visibleIds.has(row.id)) {
      warningsFor(row, 'Check both links. This listing is hidden.')
      continue
    }
    if (visibleIds.has(row.id)) {
      const name = parent.id + '-' + row.name.toLowerCase().replace(/\s+/g, ' ').trim()
      if (names.has(name)) warningsFor(row, 'This name appears twice on the same guide.')
      names.add(name)
    }
    if (state === 'Sponsored' || state === 'Scheduled') {
      const date = state === 'Sponsored' ? row.endsOn : row.startsOn
      if (validDay(date)) {
        dates.push({
          id: row.id,
          name: row.name,
          guide: parent.title,
          state: state === 'Sponsored' ? 'Ends' : 'Starts',
          date,
          days: dayNumber(date) - dayNumber(today),
        })
      }
    }
  }
  // A shared final day still overlaps. Surface possible conflicts without silently
  // pulling an agreed placement or implying exclusivity for every guide.
  const scheduled = live.filter((row) => {
    const state = placementState(row, now)
    return (state === 'Scheduled' || state === 'Sponsored') && parents.has(guideId(row))
  })
  for (const [index, row] of scheduled.entries()) {
    const conflict = scheduled
      .slice(0, index)
      .find(
        (other) =>
          guideId(other) === guideId(row) && other.startsOn! <= row.endsOn! && row.startsOn! <= other.endsOn!,
      )
    if (conflict) {
      const firstDay = [row.startsOn!, conflict.startsOn!, today].sort().at(-1)!
      warningsFor(
        row,
        'Shares a booking day with ' +
          conflict.name +
          ' on ' +
          displayDate(firstDay) +
          '. Check the agreed placement terms.',
      )
    }
  }
  const liveIds = new Set(live.map((row) => row.id))
  const unsaved = drafts.map((row) => ({
    id: row.id,
    name: row.name || 'Untitled provider',
    published: liveIds.has(row.id),
  }))
  const guides = Array.from(parents.values(), (article) => {
    const rows = visible.filter((row) => guideId(row) === article.id)
    const editorial = rows.filter((row) => row.placement === 'editorial').length
    return {
      id: article.id,
      title: article.title,
      slug: article.slug,
      editorial,
      sponsored: rows.length - editorial,
    }
  }).sort((a, b) => a.title.localeCompare(b.title, 'en'))
  return {
    today,
    guides,
    warnings,
    drafts: unsaved,
    dates: dates.sort((a, b) => a.days - b.days || a.name.localeCompare(b.name, 'en')),
    active: visible.filter((row) => row.placement === 'sponsored').length,
    scheduled: dates.filter((row) => row.state === 'Starts').length,
    ending: dates.filter((row) => row.state === 'Ends' && row.days <= 14).length,
    paused: live.filter((row) => row.paused).length,
    expired: live.filter((row) => placementState(row, now) === 'Expired').length,
  }
}
