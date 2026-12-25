import { newsArchive } from '@/lib/news-archive'
import { datesInText, displayDate } from '@/lib/display-date'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { NewsCard } from '@/components/NewsCard'
import { HeroBackdrop } from '@/components/HeroBackdrop'
import { HubStructuredData } from '@/components/HubStructuredData'
import { getNewsStories } from '@/lib/content'
import { getNewsImage } from '@/lib/news-images'
import { socialMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = socialMetadata({
  title: 'News from Finland, minus the waffle',
  description: 'Warm, original news and explainers about Helsinki and Finland, with proper context for international residents.',
  path: '/news/',
  image: '/images/heroes/news-phone-coffee.webp',
})

const categories = ['Helsinki', 'Finland', 'Work & money', 'Life admin', 'Culture & community']

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category = '' } = await searchParams
  const stories = await getNewsStories({ category: category || undefined })
  const { featured, latest, months } = newsArchive(stories)
  const featuredImage = featured ? getNewsImage(featured.slug) : null

  return (
    <main id="main" className="news-page">
      <HubStructuredData
        name="News from Finland"
        description="Original news and explainers about Helsinki and Finland, with practical context for international residents."
        path="/news/"
        items={stories.slice(0, 50).map((story) => ({ name: story.title, path: `/news/${story.slug}/` }))}
      />
      <header className="news-hero photo-hero photo-hero--dark">
        <HeroBackdrop src="/images/heroes/news-phone-coffee.webp" position="center 42%" />
        <div className="shell news-hero__inner">
          <div>
            <p className="eyebrow">Expats.fi News</p>
            <h1>News from Finland, <em>minus the waffle.</em></h1>
            <p>We follow the stories that affect life here, dig into the useful bits and explain them like a mate who has already fought through the official paperwork.</p>
          </div>
          <aside className="news-hero__note">
            <span>Our promise</span>
            <strong>Context before clicks.</strong>
            <p>Original writing, clearly linked sources and a straight answer to what each story actually means for you.</p>
          </aside>
        </div>
      </header>

      <nav className="news-topics" aria-label="News topics">
        <div className="shell">
          <Link href="/news/#news-results" aria-current={!category ? 'page' : undefined}>All news</Link>
          {categories.map((item) => <Link key={item} href={`/news/?category=${encodeURIComponent(item)}#news-results`} aria-current={category === item ? 'page' : undefined}>{item}</Link>)}
        </div>
      </nav>

      <section className="shell news-lead-section filter-target" id="news-results" aria-label={category ? `${category} news` : 'Leading story'}>
        {featured ? (
          <article className="news-lead">
            {featuredImage && <Link className="news-lead__image" href={`/news/${featured.slug}/`} aria-label={`Read ${featured.title}`}><Image src={featuredImage.src} alt={featuredImage.alt} width={1600} height={900} sizes="(max-width: 760px) 100vw, 42vw" /><span aria-hidden="true">FI News</span></Link>}
            <div className="news-lead__copy">
              <div className="news-lead__meta"><span>{featured.category}</span><time dateTime={featured.publishedAt}>{displayDate(featured.publishedAt)}</time><span>{featured.readingMinutes} min read</span></div>
              <h2><Link href={`/news/${featured.slug}/`}>{datesInText(featured.title)}</Link></h2>
              <p>{datesInText(featured.standfirst)}</p>
              <Link className="news-lead__link" href={`/news/${featured.slug}/`}>Get the full story <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ) : (
          <div className="empty-state"><h2>No stories in this <em>topic yet</em></h2><p>We are working through the useful stuff. Try all news for now.</p></div>
        )}
      </section>

      {latest.length > 0 && (
        <section className="shell news-latest section" aria-labelledby="latest-news-heading">
          <div className="section-heading"><div><p className="eyebrow">The latest</p><h2 id="latest-news-heading">Worth knowing about</h2></div>{months.length > 0 && <p><a className="text-link" href="#earlier-news">Browse earlier stories by month ↓</a></p>}</div>
          <div className="news-grid">{latest.map((story) => <NewsCard key={story.id} story={story} />)}</div>
        </section>
      )}

      {months.length > 0 && (
        <section className="shell news-archive" id="earlier-news" aria-labelledby="archive-title">
          <h2 id="archive-title">Earlier stories by month</h2>
          <p>These reports reflect what was known on the publication date. Check the linked sources for current deadlines and prices.</p>
          {months.map(([month, group], i) => (
            <details key={month} open={i === 0}>
              <summary>{month} <span>{group.length} {group.length === 1 ? 'story' : 'stories'}</span></summary>
              <ul>
                {group.map(story => (
                  <li key={story.id}>
                    <time dateTime={story.publishedAt}>{displayDate(story.publishedAt)}</time>
                    <Link prefetch={false} href={`/news/${story.slug}/`}>{datesInText(story.title)}</Link>
                    <span>{story.category}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </section>
      )}

      <section className="news-method">
        <div className="shell news-method__inner">
          <div><p className="eyebrow">How we cover Finland</p><h2>We do not just swap a few <em>words around.</em></h2></div>
          <div className="news-method__steps">
            <article><span>01</span><strong>Check the facts</strong><p>We begin with official information and reliable reporting, then link the sources so you can inspect them yourself.</p></article>
            <article><span>02</span><strong>Add the missing context</strong><p>What led here, who is affected and what the headline leaves unexplained.</p></article>
            <article><span>03</span><strong>Make it useful</strong><p>The deadline, next step, journey change or awkward Finnish system detail you actually need.</p></article>
          </div>
        </div>
      </section>

      <section className="shell news-letter section" aria-label="Newsletter preview">
        <div><p className="eyebrow">Friday briefing</p><h2>The Finland catch-up, <em>straight to your inbox.</em></h2><p>Weekend plans, a practical guide, one Finnish word and a local business to discover. <Link href="/friday/">Preview the briefing →</Link></p></div>
        <div className="news-letter__status"><span>Get on the list</span><strong>Switch it on in your Expats.fi account.</strong><p>We are still connecting the delivery side. Create a free account, choose the Friday briefing in your preferences and you will be ready when the first edition goes out.</p><div className="news-letter__actions"><Link href="/register/">Create an account</Link><Link href="/account/#account-details">Newsletter preferences</Link></div></div>
      </section>
    </main>
  )
}
