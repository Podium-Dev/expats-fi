import { activeListings,guideSlugs } from './guide-listings'
import type { NewsSummary } from './news-archive'
import { displayDate } from './display-date'
import config from '@payload-config'
import { getPayload, type Where } from 'payload'

import type { CityEvent, EventTransport } from '@/data/events'
import languageLessons from '@/data/editions/language.json'
import type { LearningResource, PracticeGroup } from '@/data/finnishLearning'
import { businessDrafts } from '@/data/business-drafts'
import { businesses as seedBusinesses } from '@/data/businesses'
import { retiredArticleSlugs } from '@/lib/article-lifecycle'
import { eventDay, eventsInWindow, helsinkiDateKey } from '@/lib/events'
import type { Article, Business, Embassy, NewsStory } from '@/payload-types'

const localBusinessTimestamp = '2026-08-25T00:00:00.000Z'

function localBusinesses(): Business[] {
  const approvedDrafts = businessDrafts.filter((business) => business.status === 'published')
  return [...seedBusinesses, ...approvedDrafts].map((business, index) => ({
    ...business,
    id: -(index + 1),
    categories: business.categories.map((label) => ({ label })),
    locations: business.locations.map((label) => ({ label })),
    status: 'published' as const,
    verificationStatus: 'reviewed' as const,
    verifiedAt: localBusinessTimestamp,
    image: null,
    updatedAt: localBusinessTimestamp,
    createdAt: localBusinessTimestamp,
  }))
}

const refreshedBusinessSlugs = new Set([
  'home-chef-mark',
  'aussie-bar',
  'alstudio-barbershop',
  'mimosa-galleria',
  'purna-yoga-helsinki',
  'himalayan-beauty-spa',
  'lazy-fox',
  'inka-roastery',
  'connect-fit',
  'byrne-carpentry',
  'vacek-valmennus',
  'vitaldon-therapy',
  'klub-studio',
])

function withRefreshedBusinessProfile(business: Business): Business {
  if (!refreshedBusinessSlugs.has(business.slug)) return business

  const refreshed = [...seedBusinesses, ...businessDrafts].find(({ slug }) => slug === business.slug)
  if (!refreshed) return business

  return {
    ...business,
    address: refreshed.address,
    bookingUrl: refreshed.bookingUrl ?? business.bookingUrl,
    categories: refreshed.categories.map((label) => ({ label })),
    description: refreshed.description,
    email: refreshed.email ?? business.email,
    featured: 'featured' in refreshed ? Boolean(refreshed.featured) : Boolean(business.featured),
    imageAlt: refreshed.imageAlt,
    imagePath: refreshed.imagePath,
    languages: business.languages || ('languages' in refreshed ? refreshed.languages : undefined),
    instagram: refreshed.instagram ?? business.instagram,
    instagramHandle: refreshed.instagramHandle ?? business.instagramHandle,
    locations: refreshed.locations.map((label) => ({ label })),
    logoAlt: refreshed.logoAlt,
    logoPath: refreshed.logoPath,
    name: refreshed.name,
    phone: refreshed.phone,
    summary: refreshed.summary,
    website: refreshed.website ?? business.website,
  }
}

// Include dated editorial additions outside the CMS in metadata and sitemaps.
function withGuideUpdate(article: Article): Article {
  const updatedAt = article.slug === 'guide-employment-finding-work' ? '2026-12-15T00:00:00.000Z' : null
  return updatedAt && Date.parse(article.updatedAt) < Date.parse(updatedAt)
    ? { ...article, updatedAt }
    : article
}

export async function getArticles({
  category,
  featured,
  limit = 250,
  query,
}: {
  category?: string
  featured?: boolean
  limit?: number
  query?: string
} = {}): Promise<Article[]> {
  const payload = await getPayload({ config })
  const and: Where[] = [{ slug: { not_in: retiredArticleSlugs } }]

  if (category) and.push({ category: { equals: category } })
  if (typeof featured === 'boolean') and.push({ featured: { equals: featured } })
  if (query) {
    and.push({
      or: [
        { title: { contains: query } },
        { description: { contains: query } },
      ],
    })
  }

  const result = await payload.find({
    collection: 'articles',
    depth: 1,
    limit,
    overrideAccess: false,
    pagination: false,
    sort: '-publishedAt',
    where: and.length ? { and } : undefined,
  })

  return result.docs.map(withGuideUpdate)
}

export async function getToolSources() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'articles',
    depth: 0,
    draft: false,
    overrideAccess: false,
    pagination: false,
    where: { slug: { not_in: retiredArticleSlugs } },
    select: { slug: true, content: true, arrival: { providersTitle: true } },
  })
  return docs
}

export async function getComparisonGuides() {
  const payload = await getPayload({ config })
  const slugs = Object.values(guideSlugs)
  const { docs } = await payload.find({
    collection: 'articles', depth: 1, draft: false, overrideAccess: false, pagination: false,
    where: { slug: { in: slugs } },
    select: { title: true, description: true, slug: true, arrival: { hero: true, checkedAt: true } },
  })
  return docs.sort((a,b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug))
}

// The collection is private. Read published rows server-side and never load commercial notes.
export async function getGuideProviders(articleId: number) {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'guide-providers',
    depth: 0,
    draft: false,
    pagination: false,
    overrideAccess: true,
    select: { internalNotes: false },
    where: { and: [{ guide: { equals: articleId } }, { _status: { equals: 'published' } }] },
  })
  return activeListings(docs)
}

export async function getArticle(slug: string): Promise<Article | null> {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'articles',
    depth: 1,
    limit: 1,
    overrideAccess: false,
    where: { slug: { equals: slug } },
  })
  return result.docs[0] ? withGuideUpdate(result.docs[0]) : null
}

export async function getNewsStories({
  category,
  featured,
  limit = 0,
}: {
  category?: string
  featured?: boolean
  limit?: number
} = {}): Promise<NewsSummary[]> {
  const payload = await getPayload({ config })
  const and: Where[] = [{ status: { equals: 'published' } }]
  if (category) and.push({ category: { equals: category } })
  if (typeof featured === 'boolean') and.push({ featured: { equals: featured } })

  const result = await payload.find({
    collection: 'news-stories',
    depth: 0,
    select: {
      title: true, slug: true, standfirst: true, category: true, practicalSummary: true,
      publishedAt: true, readingMinutes: true, featured: true, updatedAt: true,
    },
    limit,
    overrideAccess: false,
    pagination: false,
    sort: ['-publishedAt', '-id'],
    where: { and },
  })
  return result.docs
}

export async function getNewsStory(slug: string): Promise<NewsStory | null> {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'news-stories',
    depth: 1,
    limit: 1,
    overrideAccess: false,
    where: { and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }] },
  })
  return result.docs[0] || null
}

export async function getBusinesses({
  category,
  featured,
  limit = 100,
  location,
  query,
}: {
  category?: string
  featured?: boolean
  limit?: number
  location?: string
  query?: string
} = {}): Promise<Business[]> {
  if (process.env.NODE_ENV !== 'production' && !process.env.DATABASE_URL) {
    const normalisedQuery = query?.trim().toLocaleLowerCase()
    return localBusinesses()
      .filter((business) => !category || labels(business.categories).includes(category))
      .filter((business) => !location || labels(business.locations).includes(location))
      .filter((business) => typeof featured !== 'boolean' || Boolean(business.featured) === featured)
      .filter((business) => !normalisedQuery || [
        business.name,
        business.summary,
        ...labels(business.categories),
        ...labels(business.locations),
      ].some((value) => value.toLocaleLowerCase().includes(normalisedQuery)))
      .sort((left, right) => left.name.localeCompare(right.name))
      .slice(0, limit)
  }

  const payload = await getPayload({ config })
  const and: Where[] = []

  if (category) and.push({ 'categories.label': { equals: category } })
  if (location) and.push({ 'locations.label': { equals: location } })
  if (typeof featured === 'boolean') and.push({ featured: { equals: featured } })
  if (query) {
    and.push({
      or: [
        { name: { contains: query } },
        { summary: { contains: query } },
        { 'categories.label': { contains: query } },
        { 'locations.label': { contains: query } },
      ],
    })
  }

  const result = await payload.find({
    collection: 'businesses',
    depth: 1,
    limit,
    overrideAccess: false,
    pagination: false,
    sort: 'name',
    where: and.length ? { and } : undefined,
  })

  return result.docs.map(withRefreshedBusinessProfile)
}

export async function getBusiness(slug: string): Promise<Business | null> {
  if (process.env.NODE_ENV !== 'production' && !process.env.DATABASE_URL) {
    return localBusinesses().find((business) => business.slug === slug) || null
  }

  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'businesses',
    depth: 1,
    limit: 1,
    overrideAccess: false,
    where: { slug: { equals: slug } },
  })
  return result.docs[0] ? withRefreshedBusinessProfile(result.docs[0]) : null
}

export async function getEmbassies({
  query,
  region,
  representationType,
}: {
  query?: string
  region?: string
  representationType?: string
} = {}): Promise<Embassy[]> {
  const payload = await getPayload({ config })
  const and: Where[] = []

  if (region) and.push({ region: { equals: region } })
  if (representationType) and.push({ representationType: { equals: representationType } })
  if (query) {
    and.push({
      or: [
        { country: { contains: query } },
        { missionName: { contains: query } },
        { city: { contains: query } },
        { hostCountry: { contains: query } },
      ],
    })
  }

  const result = await payload.find({
    collection: 'embassies',
    limit: 250,
    overrideAccess: false,
    pagination: false,
    sort: 'country',
    where: and.length ? { and } : undefined,
  })

  return result.docs
}

export async function getEmbassy(slug: string): Promise<Embassy | null> {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'embassies',
    limit: 1,
    overrideAccess: false,
    where: { slug: { equals: slug } },
  })
  return result.docs[0] || null
}

export function labels(items?: null | { label: string }[]): string[] {
  return items?.map((item) => item.label).filter(Boolean) || []
}

function dateOnly(value: unknown): string {
  if (typeof value !== 'string' && !(value instanceof Date)) return ''
  return new Date(value).toISOString().slice(0, 10)
}

function stringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value.filter((item): item is string => typeof item === 'string')
}

function eventTransport(value: unknown): EventTransport[] {
  if (!Array.isArray(value)) return []
  return value.filter((item): item is EventTransport => {
    if (!item || typeof item !== 'object') return false
    const candidate = item as Partial<EventTransport>
    return typeof candidate.mode === 'string' && typeof candidate.advice === 'string'
  })
}

function eventCoordinates(value: unknown): CityEvent['coordinates'] {
  if (!value || typeof value !== 'object') return undefined
  const candidate = value as { latitude?: unknown; longitude?: unknown }
  if (typeof candidate.latitude !== 'number' || typeof candidate.longitude !== 'number') return undefined
  return { latitude: candidate.latitude, longitude: candidate.longitude }
}

function mapEvent(record: Record<string, unknown>): CityEvent {
  return {
    slug: String(record.slug || ''),
    title: String(record.title || ''),
    category: record.category as CityEvent['category'],
    startDate: eventDay(record.startDate),
    endDate: eventDay(record.endDate),
    sessionDates: typeof record.sessionDates === 'string' ? record.sessionDates : undefined,
    programmeLinks: Array.isArray(record.programmeLinks)
      ? record.programmeLinks.filter((link) => typeof link?.title === 'string' && typeof link?.url === 'string' && link.url.startsWith('https://'))
      : undefined,
    dateLabel: String(record.dateLabel || ''),
    timeLabel: String(record.timeLabel || ''),
    location: String(record.location || ''),
    address: String(record.address || ''),
    district: String(record.district || ''),
    coordinates: eventCoordinates(record.coordinates),
    blurb: String(record.blurb || ''),
    description: stringArray(record.description),
    price: String(record.price || ''),
    offerPrice: typeof record.offerPrice === 'number' ? record.offerPrice : undefined,
    offerUrl: typeof record.offerUrl === 'string' ? record.offerUrl : undefined,
    free: Boolean(record.free),
    soldOut: Boolean(record.soldOut),
    familyFriendly: Boolean(record.familyFriendly),
    ageNote: typeof record.ageNote === 'string' ? record.ageNote : undefined,
    bookingNote: String(record.bookingNote || ''),
    sourceName: String(record.sourceName || ''),
    sourceUrl: String(record.sourceUrl || ''),
    lastChecked: String(record.lastChecked || ''),
    updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : undefined,
    featured: Boolean(record.featured),
    transport: eventTransport(record.transport),
  }
}

export async function getEvents({ upcoming = false }: { upcoming?: boolean } = {}): Promise<CityEvent[]> {
  const now = new Date()
  const today = upcoming ? helsinkiDateKey(now) : undefined
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'events',
    limit: 250,
    pagination: false,
    overrideAccess: false,
    sort: 'startDate',
    where: today
      ? { and: [{ status: { equals: 'published' } }, { endDate: { greater_than_equal: `${today}T00:00:00+03:00` } }] }
      : { status: { equals: 'published' } },
  })
  const mapped = result.docs.map((record) => mapEvent(record as unknown as Record<string, unknown>))
  // The SQL lower bound allows summer time. Compare actual Finnish days in both seasons.
  return upcoming ? eventsInWindow(mapped.filter((event) => !event.soldOut), '', now) : mapped
}

export async function getEvent(slug: string): Promise<CityEvent | null> {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'events',
    limit: 1,
    pagination: false,
    overrideAccess: false,
    where: { and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }] },
  })
  const record = result.docs[0]
  return record ? mapEvent(record as unknown as Record<string, unknown>) : null
}

function reviewDate(value: unknown): string {
  const raw = dateOnly(value)
  if (!raw) return ''
  return displayDate(raw)
}

export async function getLearningPageData(): Promise<{
  learningPaths: Array<{ title: string; level: string; recipe: string; links: string[] }>
  learningResources: LearningResource[]
  practiceGroups: PracticeGroup[]
  ykiResources: Array<{ name: string; url: string; description: string }>
  lessons: Array<Pick<Article, 'slug' | 'title' | 'description'>>
  lastLearningReview: string
}> {
  const payload = await getPayload({ config })
  const lessonSlugs = languageLessons.map(({ slug }) => slug)
  const [paths, resources, groups, yki, lessons] = await Promise.all([
    payload.find({ collection: 'learning-paths', limit: 100, pagination: false, overrideAccess: false, sort: 'title', where: { status: { equals: 'published' } } }),
    payload.find({ collection: 'learning-resources', limit: 100, pagination: false, overrideAccess: false, sort: 'name', where: { status: { equals: 'published' } } }),
    payload.find({ collection: 'practice-groups', limit: 100, pagination: false, overrideAccess: false, sort: 'name', where: { status: { equals: 'published' } } }),
    payload.find({ collection: 'yki-resources', limit: 100, pagination: false, overrideAccess: false, sort: 'name', where: { status: { equals: 'published' } } }),
    payload.find({
      collection: 'articles', depth: 0, draft: false, overrideAccess: false, pagination: false,
      where: { slug: { in: lessonSlugs, not_in: retiredArticleSlugs } },
      select: { slug: true, title: true, description: true },
    }),
  ])

  const pathRecords = paths.docs as unknown as Array<Record<string, unknown>>
  const resourceRecords = resources.docs as unknown as Array<Record<string, unknown>>
  const groupRecords = groups.docs as unknown as Array<Record<string, unknown>>
  const ykiRecords = yki.docs as unknown as Array<Record<string, unknown>>
  const reviews = [...pathRecords, ...resourceRecords, ...groupRecords, ...ykiRecords]
    .map((record) => dateOnly(record.lastReviewedAt))
    .filter(Boolean)
    .sort()

  return {
    lessons: lessons.docs.sort((a, b) => lessonSlugs.indexOf(a.slug) - lessonSlugs.indexOf(b.slug)),
    learningPaths: pathRecords.map((record) => ({ title: String(record.title || ''), level: String(record.level || ''), recipe: String(record.recipe || ''), links: stringArray(record.links) })),
    learningResources: resourceRecords.map((record) => ({
      name: String(record.name || ''),
      category: record.category as LearningResource['category'],
      cost: record.cost as LearningResource['cost'],
      level: String(record.level || ''),
      format: String(record.format || ''),
      url: String(record.url || ''),
      description: String(record.description || ''),
      bestFor: String(record.bestFor || ''),
      note: typeof record.note === 'string' ? record.note : undefined,
      featured: Boolean(record.featured),
    })),
    practiceGroups: groupRecords.map((record) => ({
      name: String(record.name || ''),
      location: String(record.location || ''),
      schedule: String(record.schedule || ''),
      cost: String(record.cost || ''),
      url: String(record.url || ''),
      description: String(record.description || ''),
      checkFirst: String(record.checkFirst || ''),
    })),
    ykiResources: ykiRecords.map((record) => ({ name: String(record.name || ''), url: String(record.url || ''), description: String(record.description || '') })),
    lastLearningReview: reviews.length ? reviewDate(reviews[reviews.length - 1]) : 'Not reviewed yet',
  }
}
