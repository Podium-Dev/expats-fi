import {BusinessMap} from '@/components/BusinessMap'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Link from 'next/link'

import { BusinessCard } from '@/components/BusinessCard'
import { HeroBackdrop } from '@/components/HeroBackdrop'
import { HubStructuredData } from '@/components/HubStructuredData'
import { getBusinesses, labels } from '@/lib/content'
import { getCurrentMember } from '@/lib/member-auth'
import { getSavedBusinessIds } from '@/lib/saved-businesses'
import { socialMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = socialMetadata({
  title: 'Expat-owned businesses in Finland',
  description: 'Find restaurants, services and independent businesses owned by people who moved to Finland.',
  path: '/businesses/',
  image: '/images/heroes/businesses-bookshop-owner.webp',
})

export default async function BusinessesPage({ searchParams }: { searchParams: Promise<{ category?: string; language?:string; location?: string; q?: string }> }) {
  const { language='',category = '', location = '', q = '' } = await searchParams
  const [matching, allBusinesses] = await Promise.all([
    getBusinesses({ category: category || undefined, location: location || undefined, query: q || undefined }),
    getBusinesses(),
  ])
  const spoken=(b:typeof matching[number])=>b.languages?.split(',').map(s=>s.trim()).filter(Boolean)??[]
  const languages=[...new Set(allBusinesses.flatMap(spoken))].sort()
  const businesses=matching.filter(b=>!language||spoken(b).includes(language))
  const member = await getCurrentMember(await headers())
  const savedBusinessIds = member ? await getSavedBusinessIds(member.id) : new Set<number>()
  const categories = [...new Set(allBusinesses.flatMap((business) => labels(business.categories)))].sort()
  const locations = [...new Set(allBusinesses.flatMap((business) => labels(business.locations)))].sort()
  const recentBusinesses = [...allBusinesses]
    .sort((left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt))
    .slice(0, 4)

  return (
    <main id="main" className="directory-first">
      <HubStructuredData
        name="Expat-owned businesses in Finland"
        description="Restaurants, services and independent businesses owned by people who moved to Finland."
        path="/businesses/"
        items={businesses.slice(0, 50).map((business) => ({ name: business.name, path: `/businesses/${business.slug}/` }))}
      />
      <header className="page-hero photo-hero photo-hero--dark">
        <HeroBackdrop src="/images/heroes/businesses-bookshop-owner.webp" position="center 45%" />
        <div className="shell page-hero__inner"><p className="eyebrow">Community directory</p><h1>Find expat-owned businesses <em>across Finland.</em></h1><p>Spend locally and discover the people building restaurants, services and independent companies here.</p></div>
      </header>
      <div className="shell early-search"><form className="filter-form" action="/businesses/#business-directory" method="get" role="search" data-analytics-event="search_submitted" data-analytics-section="businesses">
          <label>Search<input name="q" defaultValue={q} placeholder="Pizza, barber, Helsinki…" /></label>
          <label>Category<select name="category" defaultValue={category}><option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Location<select name="location" defaultValue={location}><option value="">All locations</option>{locations.map((item) => <option key={item}>{item}</option>)}</select></label>
          {languages.length>0&&<label>Language<select name="language" defaultValue={language}><option value="">All languages</option>{languages.map(l=><option key={l}>{l}</option>)}</select></label>}
          <button type="submit">Find businesses</button>
        </form></div>
      <section className="shell listing-section filter-target" id="business-directory" aria-label="Business directory">
        <div className="listing-section__heading">
          <div>
            <p className="eyebrow">Full directory</p>
            <h2>Browse all {allBusinesses.length} businesses</h2>
          </div>
          <p>Search the complete directory or narrow it down by category and location.</p>
        </div>

        <BusinessMap areas={locations.map(city=>({city,count:businesses.filter(b=>labels(b.locations).includes(city)).length,href:'/businesses/?'+new URLSearchParams({location:city,category,q,language})+'#business-directory'})).filter(a=>a.count>0)}/>
        <p className="results-note">{businesses.length} {businesses.length === 1 ? 'business' : 'businesses'} found</p>
        {businesses.length ? <div className="business-grid">{businesses.map((business) => <BusinessCard business={business} key={business.id} showSave saved={savedBusinessIds.has(business.id)} />)}</div> : <div className="empty-state"><h2>No businesses match <em>those filters</em></h2><p>Try removing a filter or searching for a wider area.</p></div>}
      </section>
      <section className="shell directory-submit-callout" aria-labelledby="directory-submit-title">
        <div>
          <p className="eyebrow">Join the directory</p>
          <h2 id="directory-submit-title">Run an expat-owned business?</h2>
          <p>Send us the details. Listings are free, reviewed and shared with you before they go live.</p>
        </div>
        <Link className="button" href="/submit-business/" data-analytics-event="business_submission_started" data-analytics-section="business-directory-top">Submit your business <span aria-hidden="true">→</span></Link>
      </section>
      <section className="shell directory-intro" aria-labelledby="directory-shortcuts-title">
        <div>
          <p className="eyebrow">A useful way in</p>
          <h2 id="directory-shortcuts-title">Looking for somebody who <em>gets it?</em></h2>
          <p>Start with the job at hand. Find an English-speaking tradesperson, somewhere good to eat, a wellbeing service or a welcoming local space.</p>
        </div>
        <nav className="directory-shortcuts" aria-label="Popular business categories">
          <Link className={category === 'Trades' ? 'is-active' : ''} href="/businesses/?category=Trades#business-directory">Trades &amp; home help <span aria-hidden="true">→</span></Link>
          <Link className={category === 'Food & drink' ? 'is-active' : ''} href="/businesses/?category=Food%20%26%20drink#business-directory">Food &amp; drink <span aria-hidden="true">→</span></Link>
          <Link className={category === 'Health & wellbeing' ? 'is-active' : ''} href="/businesses/?category=Health%20%26%20wellbeing#business-directory">Health &amp; wellbeing <span aria-hidden="true">→</span></Link>
          <Link className={category === 'Community spaces' ? 'is-active' : ''} href="/businesses/?category=Community%20spaces#business-directory">Community spaces <span aria-hidden="true">→</span></Link>
        </nav>
      </section>
      {recentBusinesses.length > 0 && !category && !location && !q && (
        <section className="shell directory-new" aria-labelledby="directory-new-title">
          <div className="directory-new__heading">
            <div>
              <p className="eyebrow">Recently added</p>
              <h2 id="directory-new-title">The latest arrivals</h2>
            </div>
            <Link className="text-link" href="#business-directory">See the full directory <span aria-hidden="true">↓</span></Link>
          </div>
          <div className="directory-new__list">
            {recentBusinesses.map((business) => {
              const businessCategories = labels(business.categories)
              const businessLocations = labels(business.locations)

              return (
                <Link href={`/businesses/${business.slug}/`} key={`new-${business.id}`}>
                  <span>
                    <strong>{business.name}</strong>
                    <small>{[businessCategories[0], businessLocations[0]].filter(Boolean).join(' · ')}</small>
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              )
            })}
          </div>
        </section>
      )}

    </main>
  )
}
