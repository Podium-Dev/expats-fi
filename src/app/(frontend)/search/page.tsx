import { datesInText, eventDates } from '@/lib/display-date'
import { communityGuides } from '@/data/community'
import { cultureGuides } from '@/data/culture'
import { studyGuides } from '@/data/study'
import { walkPath, walkPlans } from '@/data/walk-plans'
import { guideForTopic, relatedGuideSlugs } from '@/lib/guide-topics'
import { emailPath, emailTitle, emailIntro, emailTopics } from '@/data/finnish-emails'
import { cities } from '@/data/cities'
import { normalizeSearch, relevance, shortcutFor, shortcuts } from '@/lib/discovery'
import { familyGuides } from '@/data/family'
import { housingGuides } from '@/data/housing'
import { settlingGuides } from '@/data/settling'
import { SearchMetrics } from '@/components/SearchMetrics'
import type { Metadata } from 'next'
import Link from 'next/link'

import { HeroBackdrop } from '@/components/HeroBackdrop'
import { areaGuides } from '@/data/areas'
import { eatSpots } from '@/data/eats'
import { exploreListings } from '@/data/explore'
import { finlandFoodGuides } from '@/data/finland-food-guides'
import { jouluGuides } from '@/data/joulu'
import { celebrationHref, celebrations } from '@/data/finnish-year'
import { sportsListings } from '@/data/sports'
import { getCommunityPosts } from '@/lib/community'
import { articleSeoDescription, articleSeoTitle } from '@/lib/article-journeys'
import { getArticles, getBusinesses, getEmbassies, getEvents, getNewsStories, labels } from '@/lib/content'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Search Expats.fi',
  description:
    'Search practical Finland guides, events, places, businesses, community conversations and more.',
  robots: { index: false, follow: true },
}

type SearchResult = {
  href: string
  label: string
  title: string
  description: string
  meta?: string
}

type ResultGroup = {
  title: string
  eyebrow: string
  results: SearchResult[]
  moreHref?: string
  moreLabel?: string
}

const hubs = [
  {
    title: 'Compare services in Finland',
    description: 'Compare prices for moving, a furnished stay, employer relocation and bookkeeping.',
    href: '/compare/',
    keywords: 'quotes providers comparisons',
  },
  {
    title: 'Sponsor a guide',
    description: 'See how a paid placement works and what we report.',
    href: '/partners/',
    keywords: 'sponsorship advertising sponsored listings',
  },
  {
    title: 'Lost in the Aisles',
    description: 'Look up Finnish labels and make a bilingual shopping list.',
    href: '/lost-in-the-aisles/',
    keywords: 'ingredients supermarket groceries fish meat potatoes flour dairy',
  },
  {
    title: 'Start here',
    description: 'Your first 90 days, registrations and what to sort in what order.',
    href: '/start-here/',
    keywords: 'new arrival moving first months checklist registration',
  },
  {
    title: 'Immigration and permits',
    description: 'Residence permits, EU registration, citizenship and official paperwork.',
    href: '/resources/?category=Immigration%20%26%20permits#resource-library',
    keywords: 'migri visa permit immigration eu citizen residence',
  },
  {
    title: 'Housing',
    description: 'Finding a home, reading the lease, deposits, utilities and housing problems.',
    href: '/housing/',
    keywords: 'rent flat apartment landlord electricity home',
  },
  {
    title: 'Work and money',
    description: 'Jobs, tax cards, banking, pay, benefits and getting your footing.',
    href: '/resources/?category=Work%20%26%20money#resource-library',
    keywords: 'job work career tax bank kela salary unemployment',
  },
  {
    title: 'Family',
    description: 'Healthcare, daycare, schools, support and the admin nobody explains.',
    href: '/family/',
    keywords: 'children kids school daycare health maisa parent baby',
  },
  {
    title: emailTitle,
    description: emailIntro,
    href: emailPath,
    keywords:
      'template letter writing sample messages sähköposti vuokranantaja ' +
      emailTopics.flatMap((group) => group.examples.map((e) => e.title)).join(' '),
  },
  {
    title: 'Learn Finnish',
    description: 'Free resources, courses, apps, podcasts and places to practise.',
    href: '/learn-finnish/',
    keywords: 'language finnish suomi yki course integration',
  },
  {
    title: 'Study in Finland',
    description: 'Universities, vocational education, integration training and flexible study routes.',
    href: '/study/',
    keywords: 'university school vocational degree student education',
  },
  {
    title: 'When things go wrong',
    description: 'Urgent health, housing trouble, scams, work problems and the right place to ask.',
    href: '/help/',
    keywords: 'emergency crisis police scam problem help 112',
  },
  {
    title: 'Community',
    description: 'Meet people, find groups, ask questions and support expat-owned businesses.',
    href: '/community/',
    keywords: 'friends groups meetup people social board',
  },
  {
    title: 'Events',
    description: 'Fresh Helsinki festivals, gatherings, markets and memorable nights.',
    href: '/events/',
    keywords: 'happening concert festival market free weekend',
  },
  {
    title: 'School holidays in Finland in 2027',
    description: 'Compare term dates, winter and autumn breaks and save a school calendar.',
    href: '/family/school-holidays-2027/',
    keywords: 'school holidays winter break summer Christmas autumn term fall vacation Helsinki Vantaa Espoo Turku Tampere Oulu dates talviloma hiihtoloma syysloma',
  },
  {
    title: 'Public holidays in Finland in 2027',
    description: 'Bank holidays, long weekends and a Finnish and English calendar to download.',
    href: '/finnish-year/public-holidays-2027/',
    keywords: 'public holidays national holiday calendar days off work Ascension Epiphany Boxing Day helatorstai loppiainen arkipyhät',
  },
  {
    title: 'The Finnish Year',
    description: 'Celebrations, traditions and special days in Finland.',
    href: '/finnish-year/',
    keywords:
      'public holidays calendar celebrations joulu juhannus vappu paasiainen easter traditions special days flag',
  },
  {
    title: 'Joulu: December in Finland',
    description: 'Christmas markets, festive food, traditions, Independence Day, Lucia and holiday planning.',
    href: '/joulu/',
    keywords:
      'christmas jouluaatto joulupukki december festive christmas market new year lux helsinki itsenäisyyspäivä',
  },
  {
    title: 'Food and drink',
    description: 'Finnish dishes, recipes, cafés and neighbourhood places worth knowing.',
    href: '/eats/',
    keywords: 'restaurant cafe coffee food recipe eat dinner lunch',
  },
  {
    title: 'Neighbourhood guides',
    description: 'Local walks, honest area notes and good places around Helsinki.',
    href: '/areas/',
    keywords: 'area live neighbourhood district kallio toolo helsinki',
  },
  {
    title: 'Things to do',
    description: 'Museums, islands, saunas, libraries, beaches and family days out.',
    href: '/explore/',
    keywords: 'attraction museum sauna beach island free family',
  },
  {
    title: 'Sports and activities',
    description: 'Teams, beginner sessions, facilities and ways to get moving.',
    href: '/sports/',
    keywords: 'sport club gym exercise running swimming rugby',
  },
  {
    title: 'News',
    description: 'Useful Finland news with the background and practical meaning included.',
    href: '/news/',
    keywords: 'latest update law change helsinki finland',
  },
  {
    title: 'Business directory',
    description: 'Warm profiles of expat-owned businesses across Finland.',
    href: '/businesses/',
    keywords: 'business service shop expat owned directory',
  },
  {
    title: 'Embassies and consulates',
    description: 'Find your country’s official representation in Finland.',
    href: '/embassies/',
    keywords: 'embassy consulate passport country diplomatic',
  },
  {
    title: 'Finnish culture',
    href: '/culture/',
    description: 'Sauna, workplace customs, Finnish history and finding your people.',
    keywords: 'manners gestures etiquette greetings traditions invitations',
  },
  {
    title: 'Community board',
    href: '/community/board/',
    description: 'A place to ask, share and find your people.',
    keywords: 'post question forum events social',
  },
  {
    title: 'Community rules',
    href: '/community/rules/',
    description: 'Useful, kind and safe enough to trust. Read the rules before you post.',
    keywords: 'report moderation safety',
  },
  {
    title: 'Helsinki playgrounds',
    href: '/explore/helsinki-playground-network/',
    description: 'Find your next playground. Look up places to play with kids in the city.',
    keywords: 'playparks leikkipuisto play park',
  },
  {
    title: 'Day trips from Helsinki',
    href: '/explore/day-trips/',
    description: 'Leave town for the day. Come back liking Helsinki again.',
    keywords: 'weekend getaway excursions',
  },
  {
    title: 'Walks and hikes near Helsinki',
    href: '/explore/walks-and-hikes/',
    description: '9 routes with transport, terrain and practical tips.',
    keywords: 'hiking walking nature trail outdoors',
  },
  {
    title: 'Things to do with kids',
    href: '/family/things-to-do-with-kids/',
    description: 'Good shouts for getting everybody out of the house.',
    keywords: 'family things to do children outings activities',
  },
  {
    title: 'Finland on a plate',
    href: '/eats/finland-on-a-plate/',
    description: 'Local favourites, ready-made classics and recipes worth keeping.',
    keywords: 'traditional food dishes Finnish recipes',
  },
  {
    title: 'Know your spuds!',
    href: '/eats/finland-on-a-plate/finnish-potato-guide/',
    description: 'Choose the right Finnish potato for each dish.',
    keywords: 'potatoes peruna perunat',
  },
  {
    title: 'Know your dairy',
    href: '/lost-in-the-aisles/dairy/',
    description: 'Milk, cream and other dairy products in Finnish.',
    keywords: 'maito kerma yoghurt',
  },
  {
    title: 'Flour Power',
    href: '/lost-in-the-aisles/flour-power/',
    description: 'Baking ingredients and flour labels in Finnish.',
    keywords: 'jauho baking soda',
  },
  {
    title: 'A Cut Above',
    href: '/lost-in-the-aisles/a-cut-above/',
    description: 'Look up Finnish meat cuts in English.',
    keywords: 'beef pork steak',
  },
  {
    title: 'A Reel Catch',
    href: '/lost-in-the-aisles/a-reel-catch/',
    description: 'Fish names in Finnish and English.',
    keywords: 'salmon perch seafood',
  },
  ...cities.map((c) => ({
    title: 'Settling in ' + c.name,
    description: `Local advice, ${c.transit} routes, health stations, ${c.library} library cards and waste sorting in ${c.name}.`,
    href: '/cities/' + c.slug + '/',
    keywords: `moving to ${c.service} ${c.tip} ${c.health} ${c.waste} healthcare centre recycling multilingual kirjastokortti kirjasto terveysasema`,
  })),
  {
    title: 'Friday briefing',
    description: 'Weekend picks and local news.',
    href: '/friday/',
    keywords: 'newsletter digest',
  },
] as const

function guideText(node: { text?: unknown; children?: unknown }): string {
  if (typeof node.text === 'string') return node.text
  return Array.isArray(node.children) ? node.children.map(guideText).join(' ') : ''
}

function matches(query: string, ...values: Array<string | undefined | null>) {
  return relevance(query, values[0] || '', values.slice(1).join(' ')) > 0
}

function excerpt(value: string, maxLength = 190) {
  const clean = value.trim().replace(/\s+/g, ' ')
  return clean.length > maxLength ? `${clean.slice(0, maxLength).trimEnd()}…` : clean
}

function ResultSection({ group }: { group: ResultGroup }) {
  if (!group.results.length) return null
  const headingId = `search-${group.eyebrow.replace(/\W+/g, '-').toLowerCase()}`
  return (
    <section className="site-search-results__group" aria-labelledby={headingId}>
      <div className="site-search-results__heading">
        <div>
          <p className="eyebrow">{group.eyebrow}</p>
          <h2 id={headingId}>{group.title}</h2>
        </div>
        <span>
          {group.results.length} {group.results.length === 1 ? 'match' : 'matches'}
        </span>
      </div>
      <div className="site-search-results__grid">
        {group.results.map((result) => (
          <article className="site-search-card" key={`${result.label}-${result.href}`}>
            <div>
              <span>{result.label}</span>
              {result.meta && <small>{result.meta}</small>}
            </div>
            <h3>
              <Link href={result.href}>{datesInText(result.title)}</Link>
            </h3>
            <p>{excerpt(datesInText(result.description))}</p>
            <Link className="text-link" href={result.href}>
              Open this result <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>
      {group.moreHref && (
        <Link className="site-search-results__more" href={group.moreHref}>
          {group.moreLabel || 'See more'} <span aria-hidden="true">→</span>
        </Link>
      )}
    </section>
  )
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const { q = '' } = await searchParams
  const query = Array.from((Array.isArray(q) ? q[0] || '' : q).trim())
    .slice(0, 160)
    .join('')
  const phrase = normalizeSearch(query)
  const encodedQuery = encodeURIComponent(query)

  if (!query) {
    return (
      <main id="main" className="site-search-page">
        <header className="site-search-hero photo-hero photo-hero--dark">
          <HeroBackdrop src="/images/heroes/resources-documents-laptop.webp" position="center 48%" />
          <div className="shell site-search-hero__inner">
            <div>
              <p className="eyebrow">Search Expats.fi</p>
              <h1>
                One search. <em>The whole useful bit.</em>
              </h1>
              <p>
                Guides, events, neighbourhoods, food, sports, businesses, community conversations and official
                contacts all live here.
              </p>
            </div>
            <form className="site-search-form" action="/search/" method="get" role="search">
              <label htmlFor="site-search-query">What are you trying to find?</label>
              <div>
                <input
                  list="discover"
                  id="site-search-query"
                  name="q"
                  autoFocus
                  placeholder="Kela, Kallio, rugby, daycare…"
                />
                <button type="submit">Search everything</button>
              </div>
            </form>
            <datalist id="discover">
              {shortcuts.map(([key]) => (
                <option key={key} value={key} />
              ))}
            </datalist>
          </div>
        </header>
        <section className="shell site-search-starts" aria-labelledby="search-starts-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Good places to begin</p>
              <h2 id="search-starts-heading">
                Or choose the part of life in front <em>of you.</em>
              </h2>
            </div>
            <p>You do not need the perfect search phrase. Pick a door and keep moving.</p>
          </div>
          <div className="site-search-starts__grid">
            {hubs.slice(0, 12).map((hub) => (
              <Link href={hub.href} key={hub.title}>
                <strong>{hub.title}</strong>
                <span>{hub.description}</span>
                <i aria-hidden="true">→</i>
              </Link>
            ))}
          </div>
        </section>
      </main>
    )
  }

  const [articles, newsStories, businesses, events, embassies, communityPosts] = await Promise.all([
    getArticles({ limit: 250 }),
    getNewsStories(),
    getBusinesses({ limit: 100 }),
    getEvents({ upcoming: true }),
    getEmbassies(),
    getCommunityPosts({ query, limit: 8 }),
  ])

  const published = new Set(articles.map((a) => a.slug))
  const topic = guideForTopic(query, published)
  const hubResults: SearchResult[] = hubs
    .filter((hub) => matches(query, hub.title, hub.description, hub.keywords))
    .map((hub) => ({ href: hub.href, label: 'Section', title: hub.title, description: hub.description }))
  const guideResults: SearchResult[] = [
    ...celebrations
      .filter((guide) =>
        matches(
          query,
          guide.name,
          guide.english + ' in Finland',
          guide.summary,
          guide.date,
          ...guide.sections.map((section) => `${section.title} ${section.body}`),
        ),
      )
      .map((guide) => ({
        href: celebrationHref(guide.slug),
        label: 'The Finnish Year',
        title: `${guide.name}: ${guide.english} in Finland`,
        description: guide.summary,
      })),
    ...jouluGuides
      .filter((guide) =>
        matches(
          query,
          guide.title,
          guide.summary,
          ...guide.sections.map((section) => `${section.title} ${section.body}`),
        ),
      )
      .map((guide) => ({
        href: `/joulu/${guide.slug}/`,
        label: 'Joulu',
        title: guide.title,
        description: guide.summary,
      })),
    ...articles
      .filter(
        (article) =>
          article.slug === topic ||
          matches(
            query,
            articleSeoTitle(article.slug, article.title),
            articleSeoDescription(article.slug, article.description),
            article.category,
          ) ||
          (phrase.length >= 4 &&
            (' ' + normalizeSearch(guideText(article.content.root)) + ' ').includes(' ' + phrase + ' ')),
      )
      .map((article) => ({
        href: `/resources/${article.slug}/`,
        label: article.category,
        title: articleSeoTitle(article.slug, article.title),
        description: articleSeoDescription(article.slug, article.description),
        meta: `${article.readingMinutes} min read`,
      })),
  ]
  const newsResults: SearchResult[] = newsStories
    .filter((story) => matches(query, story.title, story.standfirst, story.practicalSummary, story.category))
    .map((story) => ({
      href: `/news/${story.slug}/`,
      label: 'News',
      title: story.title,
      description: story.standfirst,
      meta: story.category,
    }))
  const eventResults: SearchResult[] = events
    .filter((event) =>
      matches(query, event.title, event.blurb, event.location, event.address, event.district, event.category),
    )
    .map((event) => ({
      href: `/events/${event.slug}/`,
      label: 'Event',
      title: event.title,
      description: event.blurb,
      meta: `${eventDates(event)} · ${event.location}`,
    }))
  const businessResults: SearchResult[] = businesses
    .filter(
      (business) =>
        matches(
          query,
          business.name,
          business.summary,
          ...labels(business.categories),
          ...labels(business.locations),
        ) ||
        (phrase === 'mover' && labels(business.categories).includes('Moving & delivery')),
    )
    .map((business) => ({
      href: `/businesses/${business.slug}/`,
      label: 'Expat-owned business',
      title: business.name,
      description: business.summary,
      meta: [...labels(business.categories), ...labels(business.locations)].slice(0, 3).join(' · '),
    }))
  const communityResults: SearchResult[] = communityPosts.map((post) => ({
    href: `/community/board/${post.slug}/`,
    label: 'Community conversation',
    title: post.title,
    description: post.body,
  }))
  const embassyResults: SearchResult[] = embassies
    .filter((embassy) =>
      matches(query, embassy.country, embassy.missionName, embassy.city, embassy.hostCountry),
    )
    .map((embassy) => ({
      href: `/embassies/${embassy.slug}/`,
      label: 'Embassy or consulate',
      title: embassy.country,
      description: embassy.missionName,
      meta: embassy.city || undefined,
    }))
  const localResults: SearchResult[] = [
    ...walkPlans
      .filter((walk) => matches(query, walk.title, walk.description, walk.start, walk.access))
      .map((walk) => ({
        href: walkPath(walk.slug),
        label: 'Walks near Helsinki',
        title: walk.title,
        description: walk.description,
        meta: walk.distance,
      })),
    ...areaGuides
      .filter((guide) =>
        matches(query, guide.title, guide.summary, guide.label, guide.goodFor, ...(guide.tags || [])),
      )
      .map((guide) => ({
        href: `/areas/${guide.slug}/`,
        label: 'Neighbourhood guide',
        title: guide.title,
        description: guide.summary,
      })),
    ...exploreListings
      .filter((listing) =>
        matches(query, listing.name, listing.category, listing.area, listing.blurb, ...listing.tags),
      )
      .map((listing) => ({
        href: `/explore/${listing.slug}/`,
        label: listing.category,
        title: listing.name,
        description: listing.blurb,
        meta: listing.area,
      })),
    ...eatSpots
      .filter((spot) =>
        matches(query, spot.name, spot.area, spot.neighbourhood, spot.kind, spot.blurb, ...spot.moods),
      )
      .map((spot) => ({
        href: `/eats/?q=${encodeURIComponent(spot.name)}#helsinki-food`,
        label: 'Food and drink',
        title: spot.name,
        description: spot.blurb,
        meta: `${spot.neighbourhood} · ${spot.price}`,
      })),
    ...finlandFoodGuides
      .filter((guide) => matches(query, guide.title, guide.summary, guide.label, ...(guide.tags || [])))
      .map((guide) => ({
        href: `/eats/finland-on-a-plate/${guide.slug}/`,
        label: 'Finland on a Plate',
        title: guide.title,
        description: guide.summary,
      })),
    ...sportsListings
      .filter((listing) =>
        matches(
          query,
          listing.name,
          listing.type,
          listing.category,
          listing.area,
          listing.blurb,
          ...listing.sports,
          ...listing.languages,
        ),
      )
      .map((listing) => ({
        href: `/sports/${listing.slug}/`,
        label: 'Sport or activity',
        title: listing.name,
        description: listing.blurb,
        meta: `${listing.category} · ${listing.area}`,
      })),
  ]

  for (const [base, guides] of [
    ['housing', housingGuides],
    ['family', familyGuides],
    ['start-here', settlingGuides],
    ['culture', cultureGuides],
    ['community', communityGuides],
    ['study', studyGuides],
  ] as const) {
    for (const guide of guides) {
      if (
        matches(
          query,
          guide.title,
          guide.summary,
          ...guide.keyFacts,
          ...('tags' in guide ? guide.tags || [] : []),
        )
      ) {
        guideResults.push({
          title: guide.title,
          description: guide.summary,
          label: guide.label,
          href: '/' + base + '/' + guide.slug + '/',
        })
      }
    }
  }
  const groups: ResultGroup[] = [
    { eyebrow: 'Best place to start', title: 'Useful sections', results: hubResults },
    {
      eyebrow: 'Practical help',
      title: 'Guides and explainers',
      results: guideResults,
      moreHref: '/resources/#resource-library',
      moreLabel: 'Browse the full guide library',
    },
    { eyebrow: 'Around Helsinki', title: 'Places, food, areas and activities', results: localResults },
    {
      eyebrow: 'What is happening',
      title: 'Upcoming events',
      results: eventResults,
      moreHref: `/events/?q=${encodedQuery}#events-listing`,
      moreLabel: 'Search the full events calendar',
    },
    { eyebrow: 'The useful news', title: 'News and current explainers', results: newsResults },
    {
      eyebrow: 'Support local',
      title: 'Expat-owned businesses',
      results: businessResults,
      moreHref: `/businesses/?q=${encodedQuery}#business-directory`,
      moreLabel: 'Search the full business directory',
    },
    {
      eyebrow: 'From the community',
      title: 'Member conversations',
      results: communityResults,
      moreHref: `/community/board/?q=${encodedQuery}`,
      moreLabel: 'Search the community board',
    },
    {
      eyebrow: 'Official contacts',
      title: 'Embassies and consulates',
      results: embassyResults,
      moreHref: `/embassies/?q=${encodedQuery}`,
      moreLabel: 'Search every country',
    },
  ]
  const score = (r: SearchResult) =>
    relevance(query, r.title, r.description + ' ' + r.label) +
    (r.href.startsWith('/businesses/') && normalizeSearch(r.title) === phrase ? 1 : 0)
  for (const group of groups) group.results.sort((a, b) => score(b) - score(a))
  const shortcut = shortcutFor(query, published)
  const suggestions =
    !shortcut && !groups.some((group) => group.results.length)
      ? relatedGuideSlugs(query, published).flatMap((slug) => {
          const article = articles.find((item) => item.slug === slug)
          return article
            ? [
                {
                  href: '/resources/' + slug + '/',
                  title: articleSeoTitle(slug, article.title),
                  label: article.category,
                  description: articleSeoDescription(slug, article.description),
                },
              ]
            : []
        })
      : []
  // A full page title is more specific than a topic. For a topic such as
  // “everyday life”, prefer the guide over an incidental phrase in a longer title.
  const ranked = groups.flatMap((g) => g.results).sort((a, b) => score(b) - score(a))
  const topicResult = topic && ranked.find((r) => r.href === '/resources/' + topic + '/')
  const best = shortcut
    ? { title: shortcut[1], href: shortcut[2] }
    : topicResult && normalizeSearch(ranked[0].title) !== phrase
      ? topicResult
      : ranked[0]
  for (const group of groups)
    group.results = group.results.filter((r) => r.href !== best?.href.split('#')[0]).slice(0, 12)
  const totalResults =
    Number(Boolean(best)) + groups.reduce((total, group) => total + group.results.length, 0)

  return (
    <main id="main" className="site-search-page">
      <header className="site-search-hero site-search-hero--results photo-hero photo-hero--dark">
        <HeroBackdrop src="/images/heroes/resources-documents-laptop.webp" position="center 48%" />
        <div className="shell site-search-hero__inner">
          <div>
            <p className="eyebrow">Search Expats.fi</p>
            <h1>Results for “{query}”</h1>
            <p>
              {totalResults
                ? `${totalResults} useful ${totalResults === 1 ? 'match' : 'matches'} from across the site.`
                : 'No exact match yet. Try a broader word or use one of the routes below.'}
            </p>
          </div>
          <form className="site-search-form" action="/search/" method="get" role="search">
            <label htmlFor="site-search-query">Search again</label>
            <div>
              <input list="discover" id="site-search-query" name="q" defaultValue={query} />
              <button type="submit">Search everything</button>
            </div>
          </form>
          <datalist id="discover">
            {shortcuts.map(([key]) => (
              <option key={key} value={key} />
            ))}
          </datalist>
        </div>
      </header>
      <div className="shell site-search-results">
        <SearchMetrics key={query} count={totalResults} />
        {best && (
          <div className="action-panel">
            <p className="eyebrow">Best match</p>
            <h2>
              <Link href={best.href}>{datesInText(best.title)} →</Link>
            </h2>
            {best.href.includes('international-movers') && phrase === 'mover' && (
              <p>
                Moving within Finland?{' '}
                <Link href="/businesses/?category=Moving%20%26%20delivery#business-directory">
                  Find local moving and delivery services →
                </Link>
              </p>
            )}
            {best.href.includes('guide-employment-employment-law-and-disputes') && (
              <p>If your employer may be insolvent, check the wage guarantee deadline now. Each payday can have a separate deadline.</p>
            )}
            {best.href.includes('guide-employment-employment-services') && (
              <p>Register by your first day of unemployment. Apply for benefits separately.</p>
            )}
            {best.href === '/help/#crime-and-documents' && (
              <p>
                Use your bank’s official app or a verified number. Ask the bank to block affected cards or
                credentials before gathering evidence.
              </p>
            )}
            {best.href.includes('teeth-cleaning') && (
              <p>This guide covers dental costs. Ask providers directly about appointments in English.</p>
            )}
            {best.href.includes('guide-moving-to-finland-registration') && (
              <p>
                DVV handles personal details and addresses. Check the guide for the registration route that
                applies to you.
              </p>
            )}
          </div>
        )}
        {suggestions.length > 0 && (
          <ResultSection
            group={{ eyebrow: 'Related topics', title: 'These guides may help', results: suggestions }}
          />
        )}
        {totalResults ? (
          groups.map((group) => <ResultSection group={group} key={group.eyebrow} />)
        ) : (
          <section className="site-search-no-results">
            <span aria-hidden="true">?</span>
            <div>
              <h2>Try one wider word.</h2>
              <p>
                Search for the job instead of the office, or the area instead of the exact venue. “Tax”,
                “Kallio”, “kids” and “Finnish” are all good starting points.
              </p>
              <Link className="text-link" href="/search/">
                Browse the main sections <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
