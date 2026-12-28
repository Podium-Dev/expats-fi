import { holidayPath, schoolsPath } from '@/data/holiday-dates'
import { emailPath } from '@/data/finnish-emails'
import {cities} from '@/data/cities'
import type { MetadataRoute } from 'next'
import { areaGuides } from '@/data/areas'
import { communityGuides } from '@/data/community'
import { cultureGuideReviewDates, cultureGuides } from '@/data/culture'
import { exploreListings } from '@/data/explore'
import { walkPath, walkPlans, walksPath, walksUpdated } from '@/data/walk-plans'
import { familyGuides, familyReviewDate } from '@/data/family'
import { finlandFoodGuides } from '@/data/finland-food-guides'
import { housingGuides, housingReviewDate, housingUpdated } from '@/data/housing'
import { settlingGuides, settlingReviewed } from '@/data/settling'
import { sportsListings } from '@/data/sports'
import { studyGuides } from '@/data/study'
import { jouluGuides, jouluReviewed } from '@/data/joulu'
import { celebrationHref, celebrations, finnishYearReviewed } from '@/data/finnish-year'
import { getArticles, getBusinesses, getEmbassies, getEvents, getNewsStories } from '@/lib/content'

export const dynamic = 'force-dynamic'

function checkedDate(value: string): Date {
  const date = new Date(`${value} UTC`)
  if (Number.isNaN(date.getTime())) throw new Error(`Invalid sitemap review date: ${value}`)
  return date
}

function latestDate(values: Date[], fallback: Date): Date {
  if (values.length === 0) return fallback
  return new Date(Math.max(...values.map((value) => value.getTime())))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, businesses, embassies, events, newsStories] = await Promise.all([getArticles(), getBusinesses(), getEmbassies(), getEvents({ upcoming: true }), getNewsStories()])
  const reviewed25August = new Date('2026-08-25T00:00:00.000Z')
  const reviewed27August = new Date('2026-08-27T00:00:00.000Z')
  const reviewed28August = new Date('2026-08-28T00:00:00.000Z')
  const updated14September = new Date('2026-09-14T05:43:45.000Z')
  const updated15September = new Date('2026-09-15T05:37:38.000Z')
  const updated26December = new Date('2026-12-26T11:32:00.000Z')
  const updated14December = new Date('2026-12-14T00:00:00.000Z')
  const updated15December = new Date('2026-12-15T00:00:00.000Z')
  const updated10December = new Date('2026-12-10T00:00:00.000Z')
  const updated24September = new Date('2026-09-24T00:00:00.000Z')
  const latestArticle = latestDate(articles.map((article) => new Date(article.updatedAt)), updated14September)
  const latestNewsStory = latestDate(newsStories.map((story) => new Date(story.updatedAt)), updated14September)
  // A free-text review label can be translated or edited in Payload.
  // Use the record timestamp so a display label can never break the sitemap.
  const latestEvent = latestDate(events.flatMap((event) => event.updatedAt ? [new Date(event.updatedAt)] : []), updated26December)
  const latestExploreListing = latestDate(exploreListings.map((listing) => checkedDate(listing.lastChecked)), updated14September)
  const latestSportsListing = latestDate(sportsListings.map((listing) => checkedDate(listing.lastChecked)), updated14September)
  const latestBusiness = latestDate(businesses.map((business) => new Date(business.updatedAt)), updated14September)
  const latestEmbassy = latestDate(embassies.map((embassy) => new Date(embassy.updatedAt)), updated14September)
  const entries: MetadataRoute.Sitemap = [
    { url: 'https://expats.fi/', lastModified: latestDate([updated14December, latestNewsStory, latestEvent], updated10December), priority: 1 },
    ...['cities', ...cities.map(c => 'cities/' + c.slug)].map(path => ({
      url: 'https://expats.fi/' + path + '/', lastModified: updated26December, priority: .7,
    })),
    { url: 'https://expats.fi/friday/', priority: .7 },
    { url:'https://expats.fi/tools/',lastModified:latestDate([latestArticle, updated26December], updated26December),priority:.85 },
    { url:'https://expats.fi/compare/',priority:.85 },
    { url:'https://expats.fi/partners/',lastModified:updated26December,priority:.4 },
    { url: 'https://expats.fi/about/', lastModified: updated26December, priority: .7 },
    { url: 'https://expats.fi/start-here/', lastModified: updated15December, priority: 1 },
    { url: 'https://expats.fi/culture/', lastModified: updated14September, priority: .9 },
    { url: 'https://expats.fi/community/', lastModified: updated14September, priority: .9 },
    { url: 'https://expats.fi/community/board/', lastModified: updated24September, priority: .8 },
    { url: 'https://expats.fi/privacy/', lastModified: updated26December, priority: .3 },
    { url: 'https://expats.fi/community/rules/', priority: .3 },
    { url: 'https://expats.fi/terms/', priority: .3 },
    { url: 'https://expats.fi/housing/', lastModified: new Date(housingUpdated), priority: .9 },
    { url: 'https://expats.fi/help/', lastModified: updated26December, priority: .9 },
    { url: 'https://expats.fi/resources/', lastModified: latestDate([latestArticle, updated15December], updated15December), priority: .9 },
    { url: 'https://expats.fi/family/', lastModified: latestDate([updated26December, ...familyGuides.map(guide=>new Date(familyReviewDate(guide.slug)))], updated15December), priority: .9 },
    { url: 'https://expats.fi/family/things-to-do-with-kids/', lastModified: updated15September, priority: .85 },
    { url: 'https://expats.fi/learn-finnish/', lastModified: updated26December, priority: .9 },
    { url: 'https://expats.fi' + emailPath, lastModified: updated26December, priority: .8 },
    { url: 'https://expats.fi/study/', lastModified: updated14September, priority: .9 },
    { url: 'https://expats.fi/news/', lastModified: latestNewsStory, priority: .9 },
    { url: 'https://expats.fi/areas/', lastModified: updated14September, priority: .9 },
    { url: 'https://expats.fi/eats/', lastModified: updated26December, priority: .9 },
    { url: 'https://expats.fi/explore/', lastModified: latestExploreListing, priority: .9 },
    { url: 'https://expats.fi/explore/day-trips/', lastModified: updated24September, priority: .85 },
    { url: 'https://expats.fi' + walksPath, lastModified: new Date(walksUpdated), priority: .9 },
    ...walkPlans.map(plan => ({ url: 'https://expats.fi' + walkPath(plan.slug), lastModified: new Date(walksUpdated), priority: .8 })),
    { url: 'https://expats.fi/events/', lastModified: latestEvent, priority: .9 },
    { url: 'https://expats.fi/joulu/', lastModified: latestDate([checkedDate(jouluReviewed),latestEvent], updated26December), priority: .9 },
    { url: 'https://expats.fi/finnish-year/', lastModified: updated26December, priority: .9 },
    { url: 'https://expats.fi' + holidayPath, lastModified: updated26December, priority: .85 },
    { url: 'https://expats.fi' + schoolsPath, lastModified: updated26December, priority: .85 },
    ...celebrations.map((guide) => ({ url: `https://expats.fi${celebrationHref(guide.slug)}`, lastModified: checkedDate(finnishYearReviewed), priority: .8 })),
    ...jouluGuides.map((guide) => ({ url: `https://expats.fi/joulu/${guide.slug}/`, lastModified: checkedDate(jouluReviewed), priority: .8 })),
    { url: 'https://expats.fi/sports/', lastModified: latestSportsListing, priority: .9 },
    { url: 'https://expats.fi/businesses/', lastModified: latestBusiness, priority: .9 },
    { url: 'https://expats.fi/embassies/', lastModified: latestEmbassy, priority: .9 },
    ...articles.map((article) => ({ url: `https://expats.fi/resources/${article.slug}/`, lastModified: new Date(article.updatedAt), priority: .7 })),
    ...newsStories.map((story) => ({ url: `https://expats.fi/news/${story.slug}/`, lastModified: new Date(story.updatedAt), priority: .8 })),
    ...areaGuides.map((guide) => ({ url: `https://expats.fi/areas/${guide.slug}/`, lastModified: reviewed25August, priority: .8 })),
    ...events.map((event) => ({ url: `https://expats.fi/events/${event.slug}/`, lastModified: event.updatedAt ? new Date(event.updatedAt) : undefined, priority: .7 })),
    ...exploreListings.map((listing) => ({ url: `https://expats.fi/explore/${listing.slug}/`, lastModified: checkedDate(listing.lastChecked), priority: .7 })),
    ...sportsListings.map((listing) => ({ url: `https://expats.fi/sports/${listing.slug}/`, lastModified: checkedDate(listing.lastChecked), priority: .7 })),
    ...familyGuides.map((guide) => ({ url: `https://expats.fi/family/${guide.slug}/`, lastModified: new Date(familyReviewDate(guide.slug)), priority: .8 })),
    ...studyGuides.map((guide) => ({ url: `https://expats.fi/study/${guide.slug}/`, lastModified: reviewed28August, priority: .8 })),
    ...housingGuides.map((guide) => ({ url: `https://expats.fi/housing/${guide.slug}/`, lastModified: new Date(housingReviewDate(guide.slug)), priority: .8 })),
    ...settlingGuides.map((guide) => ({ url: `https://expats.fi/start-here/${guide.slug}/`, lastModified: new Date(settlingReviewed(guide.slug)), priority: .9 })),
    ...cultureGuides.map((guide) => ({ url: `https://expats.fi/culture/${guide.slug}/`, lastModified: cultureGuideReviewDates[guide.slug] ? checkedDate(cultureGuideReviewDates[guide.slug]) : reviewed27August, priority: .8 })),
    { url: 'https://expats.fi/eats/finland-on-a-plate/', lastModified: new Date('2026-12-17'), priority: .85 },
    { url: 'https://expats.fi/eats/finland-on-a-plate/finnish-potato-guide/', lastModified: updated26December, priority: .8 },
    { url: 'https://expats.fi/lost-in-the-aisles/', lastModified: new Date('2026-12-17'), priority: .8 },
    { url: 'https://expats.fi/lost-in-the-aisles/dairy/', lastModified: new Date('2026-12-17'), priority: .8 },
    { url: 'https://expats.fi/lost-in-the-aisles/flour-power/', lastModified: new Date('2026-12-17'), priority: .8 },
    { url: 'https://expats.fi/lost-in-the-aisles/a-cut-above/', lastModified: new Date('2026-12-19'), priority: .8 },
    { url: 'https://expats.fi/lost-in-the-aisles/a-reel-catch/', lastModified: new Date('2026-12-19'), priority: .8 },
    { url: 'https://expats.fi/lost-in-the-aisles/root-awakening/', lastModified: new Date('2026-12-28'), priority: .8 },
    ...finlandFoodGuides.map((guide) => ({ url: `https://expats.fi/eats/finland-on-a-plate/${guide.slug}/`, lastModified: reviewed27August, priority: .8 })),
    ...communityGuides.map((guide) => ({ url: `https://expats.fi/community/${guide.slug}/`, lastModified: reviewed25August, priority: .8 })),
    ...businesses.map((business) => ({ url: `https://expats.fi/businesses/${business.slug}/`, lastModified: new Date(business.updatedAt), priority: .7 })),
    ...embassies.map((embassy) => ({ url: `https://expats.fi/embassies/${embassy.slug}/`, lastModified: new Date(embassy.updatedAt), priority: .65 })),
  ]

  return entries
}
