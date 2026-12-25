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
    title: 'Moving to ' + c.name + ' · Local advice and transport',
    description: c.service + ' and ' + c.transit + ' for newcomers. ' + c.tip,
    alternates: { canonical: '/cities/' + c.slug + '/' },
  }
}
export default async function City(props: Props) {
  const c = await city(props)
  return (
    <main id="main" className="shell section">
      <Link href="/cities/">← All cities</Link>
      <p className="eyebrow">Your first week</p>
      <h1>Settling in {c.name}</h1>
      <div className="city-grid">
        <section className="action-panel">
          <h2>Get local guidance</h2>
          <p>Check available languages, appointment options and what to bring before visiting.</p>
          <a href={c.url}>{c.service} ↗</a>
        </section>
        <section className="action-panel">
          <h2>Plan the commute</h2>
          <p>{c.tip}</p>
          <a href={c.transport}>{c.transit} ↗</a>
        </section>
        <section className="action-panel">
          <h2>Ask someone local</h2>
          <p>Ask about neighbourhoods, schools and activities in {c.name}.</p>
          <Link href={'/community/board/?q=' + c.name + '#community-conversations'}>Community discussions →</Link>
        </section>
      </div>
      <div className="quick-links">
        <Link href="/start-here/first-90-days-in-finland/#checklist">Arrival checklist</Link>
        <Link href="/housing/">Renting a home</Link>
        {c.slug === 'helsinki' && <Link href="/resources/guide-housing-furnished-apartments-in-finland/">Furnished stays</Link>}
        <Link href="/resources/guide-moving-to-finland-international-movers/">Compare movers</Link>
        {c.slug === 'helsinki' && <Link href="/areas/">Neighbourhoods</Link>}
        {c.slug === 'helsinki' && <Link href="/family/schooling-in-helsinki/">English-language schools</Link>}
        <Link href="/learn-finnish/">Learn Finnish</Link>
      </div>
    </main>
  )
}
