import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cities } from '@/data/cities'
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return cities.map(({ slug }) => ({ slug }))
}
async function city({ params }: Props) {
  const { slug } = await params
  return cities.find((c) => c.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const c = await city(props)
  return {
    title: 'Moving to ' + c.name + ' · Local services and transport',
    description: `Find your health station in ${c.name}, get a ${c.library} library card, plan a trip with ${c.transit} and ask ${c.service} for help.`,
    alternates: { canonical: '/cities/' + c.slug + '/' },
  }
}
export default async function City(props: Props) {
  const c = await city(props)
  return (
    <main id="main" className="shell section">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Cities', path: '/cities/' },
          { name: c.name, path: '/cities/' + c.slug + '/' },
        ])}
      />
      <Link href="/cities/">← All cities</Link>
      <p className="eyebrow">Your first week</p>
      <h1>Settling in {c.name}</h1>
      <p>
        Start with the task you need today. Follow the local service link for current hours and appointment
        instructions.
      </p>
      <div className="city-grid city-services">
        <section className="action-panel">
          <h2>Get local guidance</h2>
          <p>{c.advice}</p>
          <a href={c.url}>{c.service} ↗</a>
        </section>
        <section className="action-panel">
          <h2>Plan the commute</h2>
          <p>{c.tip}</p>
          <a href={c.transport}>{c.transit} ↗</a>
        </section>
        <section className="action-panel" id="health-station">
          <h2>Find a health station</h2>
          <p>{c.booking}</p>
          <p>
            <a href={c.station}>{c.health} ↗</a>
          </p>
          <Link href="/resources/guide-living-in-finland-public-healthcare/">
            Public healthcare and urgent help →
          </Link>
        </section>
        <section className="action-panel" id="library">
          <h2>Get a library card</h2>
          <p>{c.borrowing}</p>
          <a href={c.card}>{c.library} card instructions ↗</a>
        </section>
        <section className="action-panel" id="recycling">
          <h2>Sort household waste</h2>
          <p>{c.sorting}</p>
          <a href={c.recycling}>{c.waste} ↗</a>
        </section>
        <section className="action-panel">
          <h2>Ask someone local</h2>
          <p>Ask about neighbourhoods, schools and activities in {c.name}.</p>
          <Link href={'/community/board/?q=' + c.name + '#community-conversations'}>
            Community discussions →
          </Link>
        </section>
      </div>
      <p>
        Local service links checked <time dateTime="2026-12-26">26 December 2026</time>.
      </p>
      <h2>Next steps in {c.name}</h2>
      <div className="quick-links">
        <Link href="/start-here/first-90-days-in-finland/#checklist">Arrival checklist</Link>
        <Link href="/housing/">Renting a home</Link>
        {c.slug === 'helsinki' && (
          <Link href="/resources/guide-housing-furnished-apartments-in-finland/">Furnished stays</Link>
        )}
        <Link href="/resources/guide-moving-to-finland-international-movers/">Compare movers</Link>
        {c.slug === 'helsinki' && <Link href="/areas/">Neighbourhoods</Link>}
        {c.slug === 'helsinki' && <Link href="/family/schooling-in-helsinki/">English-language schools</Link>}
        <Link href={'/family/school-holidays-2027/#' + c.slug}>{c.name} school holidays</Link>
        <Link href="/resources/guide-living-in-finland-seasons/#daylight">Sunrise and sunset</Link>
        <Link href="/learn-finnish/email-templates/">Finnish email examples</Link>
        <Link href="/learn-finnish/">Learn Finnish</Link>
      </div>
    </main>
  )
}
