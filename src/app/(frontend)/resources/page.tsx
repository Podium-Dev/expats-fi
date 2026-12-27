import type { Metadata } from 'next'
import '../start-here/arrival-faq.css'
import './library.css'
import { AccentTitle } from '@/components/AccentTitle'
import { headers } from 'next/headers'
import Link from 'next/link'

import { ArticleCard } from '@/components/ArticleCard'
import { HeroBackdrop } from '@/components/HeroBackdrop'
import { HubStructuredData } from '@/components/HubStructuredData'
import { getArticles } from '@/lib/content'
import { getCurrentMember } from '@/lib/member-auth'
import { getSavedArticleIds } from '@/lib/saved-articles'
import { socialMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = socialMetadata({
  title: 'Resources for foreigners in Finland: English guides',
  description: 'Find English-language resources for moving to Finland and living here. Get help with permits, jobs, housing, taxes and benefits, with links to official services.',
  path: '/resources/',
  image: '/images/heroes/resources-documents-laptop.webp',
})

const newcomerResources = [
  ['Planning the move', 'InfoFinland', 'See how housing, work and family fit together before you move.', 'https://infofinland.fi/en/moving-to-finland/moving-to-finland-checklist'],
  ['Permits and registration', 'Migri', 'Choose your reason for coming to Finland and check the application steps.', 'https://migri.fi/i-want-to-come-to-finland'],
  ['Jobs in English', 'Work in Finland', 'Search by job title, company or location. Check the languages needed for the actual role.', 'https://www.workinfinland.com/en/wif/open-jobs/'],
  ['Local help in Helsinki', 'Helsinki-info', 'Ask in English by phone or chat if you’re unsure which city service to contact.', 'https://www.hel.fi/en/decision-making/contact-the-city-of-helsinki/advisory-services/helsinki-info'],
  ['Looking for work', 'Job Market Finland', 'Browse vacancies and find employment services in your area.', 'https://tyomarkkinatori.fi/en'],
  ['Starting work', 'Vero', 'Check what to do about tax when you arrive from abroad.', 'https://www.vero.fi/en/individuals/tax-cards-and-tax-returns/arriving_in_finland/'],
  ['Benefits', 'Kela', 'Find out how to report your move and which benefits you can apply for.', 'https://www.kela.fi/moving-to-finland'],
] as const

const categories = ['Immigration & permits', 'Work & money', 'Housing', 'Health & wellbeing', 'Getting around', 'Family', 'Everyday life']

function getResourceHero(category: string, query: string) {
  if (category === 'Work & money') {
    return {
      src: '/images/heroes/work-money-financial-planning.webp',
      position: 'center 54%',
      eyebrow: 'Work and money',
      title: 'Work, tax and money without the mystery.',
      description: 'Practical help with finding work, understanding pay, banking, tax cards, benefits and the bits that only seem obvious after somebody explains them.',
    }
  }

  if (category === 'Immigration & permits') {
    return {
      src: '/images/heroes/immigration-permits.webp',
      position: 'center 42%',
      eyebrow: 'Immigration and permits',
      title: 'Find the route that actually fits your move.',
      description: 'Residence permits, EU registration, citizenship and the documents to check before dates, jobs or family plans become expensive.',
    }
  }

  if (query.trim().toLowerCase() === 'relocation') {
    return {
      src: '/images/heroes/moving-relocation.webp',
      position: 'center 46%',
      eyebrow: 'Moving to Finland',
      title: 'Pack the move in the right order.',
      description: 'Clear help with relocation services, belongings, storage, customs and the practical choices between deciding to move and getting the keys.',
    }
  }

  if (query.trim().toLowerCase() === 'registration') {
    return {
      src: '/images/heroes/registration-established.webp',
      position: 'center 42%',
      eyebrow: 'Getting established',
      title: 'Get your Finnish details connected.',
      description: 'Personal identity codes, addresses, municipality of residence and the registrations that unlock everyday services after you arrive.',
    }
  }

  return {
    src: '/images/heroes/resources-documents-laptop.webp',
    position: 'center 48%',
    eyebrow: 'Life in Finland',
    title: 'Resources for foreigners in Finland',
    description: 'Looking for work, sorting your first tax card or figuring out where to start? Find the right service in English or search our practical guides.',
  }
}

export default async function ResourcesPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) {
  const { category = '', q = '' } = await searchParams
  const articles = await getArticles({ category: category || undefined, query: q || undefined })
  const member = await getCurrentMember(await headers())
  const savedArticleIds = member ? await getSavedArticleIds(member.id) : new Set<number>()
  const hero = getResourceHero(category, q)
  const hasFilters = Boolean(category || q.trim())
  const topics = [...new Set([...categories, ...articles.map((a) => a.category)])]
    .map((name) => ({
      name,
      id: 'guides-' + name.toLowerCase().replace(/[^a-z]+/g, '-'),
      items: articles.filter((a) => a.category === name),
    }))
    .filter((topic) => topic.items.length)
  const showTopics = topics.length > 1 && articles.length > 18
  const grid = (items: typeof articles) => (
    <div className="article-grid">
      {items.map((article) => (
        <ArticleCard article={article} key={article.id} showSave saved={savedArticleIds.has(article.id)} />
      ))}
    </div>
  )
  const resultTitle = q.trim()
    ? `Guides matching “${q.trim()}”`
    : category
      ? `${category} guides`
      : 'All practical guides'

  return (
    <main id="main">
      <HubStructuredData
        name="Resources for foreigners in Finland"
        description="Plain-English guides covering permits, work, money, healthcare, housing, family and everyday life in Finland."
        path="/resources/"
        items={articles.slice(0, 50).map((article) => ({ name: article.title, path: `/resources/${article.slug}/` }))}
      />
      <header className="page-hero photo-hero">
        <HeroBackdrop
          src={hero.src}
          position={hero.position}
        />
        <div className="shell page-hero__inner">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1><AccentTitle>{hero.title}</AccentTitle></h1>
          <p>{hero.description}</p>
        </div>
      </header>
      <section className="shell listing-section filter-target" id="resource-library" aria-label="Resource library">
        <form className="filter-form" action="/resources/#resource-library" method="get" role="search" data-analytics-event="search_submitted" data-analytics-section="resources">
          <label>Search<input name="q" defaultValue={q} placeholder="Permits, tax, healthcare…" /></label>
          <label>Topic<select name="category" defaultValue={category}><option value="">All topics</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <button type="submit">Find guides</button>
        </form>
        {!hasFilters && (
          <section id="newcomer-resources" className="arrival-faq" aria-labelledby="newcomer-heading">
            <div className="section-heading">
              <h2 id="newcomer-heading">English-language resources for <em>moving to Finland</em></h2>
              <a className="text-link" href="#all-guides">Skip to all guides ↓</a>
            </div>
            <div className="arrival-faq__grid">
              <article>
                <h3>What should I do first?</h3>
                <p>Start with what you’ll need before you leave, then follow the first 90 days at your own pace.</p>
                <Link className="text-link" href="/start-here/">Moving to Finland checklist →</Link>
                <Link className="text-link" href="/tools/">Tools and downloads →</Link>
              </article>
              {newcomerResources.map(([task, name, description, url]) => (
                <article key={name}>
                  <h3>{task}</h3>
                  <p>{description}</p>
                  <a className="text-link" href={url}>{name} ↗</a>
                </article>
              ))}
            </div>
          </section>
        )}
        <div className="resource-listing__heading filter-target" id="all-guides">
          <div className="filter-results-copy"><p className="eyebrow">Guide library</p><h2>{resultTitle}</h2><p>{hasFilters ? 'The results below match your current search. Clear the filters whenever you want the full library back.' : 'Browse the full collection or use the search and topic filters to narrow things down.'}</p></div>
          <div className="filter-results-status"><p aria-live="polite">{articles.length} {articles.length === 1 ? 'guide' : 'guides'} found</p>{hasFilters && <Link href="/resources/#resource-library">Show everything</Link>}</div>
        </div>
        {showTopics ? (
          <>
            <nav className="library-nav" aria-label="Jump to guides by topic">
              {topics.map(({ id, name, items }) => (
                <a key={id} href={'#' + id}>{name} <span>{items.length}</span></a>
              ))}
            </nav>
            {topics.map(({ id, name, items }) => (
              <section key={id} className="library-topic filter-target" aria-labelledby={id}>
                <div className="library-topic__head">
                  <h2 id={id}>{name}</h2>
                  <a className="text-link" href="#all-guides">All topics ↑</a>
                </div>
                {grid(items)}
              </section>
            ))}
          </>
        ) : articles.length ? grid(articles) : <div className="empty-state"><h2>No guides match <em>that search</em></h2><p>Try a broader phrase or choose all topics.</p></div>}
      </section>
    </main>
  )
}
