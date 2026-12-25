import type { NewsStory } from '../payload-types'

export type NewsSummary = Pick<
  NewsStory,
  | 'id'
  | 'slug'
  | 'title'
  | 'standfirst'
  | 'category'
  | 'practicalSummary'
  | 'publishedAt'
  | 'readingMinutes'
  | 'featured'
  | 'updatedAt'
>

const archiveMonth = new Intl.DateTimeFormat('en-GB', {
  month: 'long',
  year: 'numeric',
  timeZone: 'Europe/Helsinki',
})

// Keep the editor's leading story, then the six newest other reports.
// Expose every remaining headline in the server HTML, even without JavaScript.
export function newsArchive<T extends Pick<NewsSummary, 'id' | 'publishedAt' | 'featured'>>(stories: T[]) {
  const featured = stories.find((s) => s.featured) ?? stories[0]
  const rest = stories.filter((s) => s.id !== featured?.id)
  const months = new Map<string, T[]>()
  for (const story of rest.slice(6)) {
    const month = archiveMonth.format(new Date(story.publishedAt))
    const group = months.get(month) ?? []
    group.push(story)
    months.set(month, group)
  }
  return { featured, latest: rest.slice(0, 6), months: [...months.entries()] }
}
