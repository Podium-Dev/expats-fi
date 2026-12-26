import { HubStructuredData } from '@/components/HubStructuredData'
import { getArticle } from '@/lib/content'
import Link from 'next/link'
import { cities } from '@/data/cities'
export const dynamic = 'force-dynamic'
export const metadata = {
  title: 'City guides for newcomers to Finland',
  description:
    'Find local guidance, transport, health stations, libraries and recycling in Helsinki, Espoo, Vantaa, Tampere, Turku and Oulu.',
  alternates: { canonical: '/cities/' },
}
export default async function CityIndex() {
  const commuting = await getArticle('guide-living-in-finland-city-by-city')
  return (
    <main id="main" className="shell section">
      <HubStructuredData
        name={metadata.title}
        description={metadata.description}
        path="/cities/"
        items={cities.map(({ slug, name }) => ({ name, path: '/cities/' + slug + '/' }))}
      />
      <p className="eyebrow">Across Finland</p>
      <h1>Find your city</h1>
      <p>
        Choose a city for health stations, public transport, library cards, recycling and multilingual advice.
      </p>
      <p>
        <Link className="text-link" href="/start-here/cost-of-living-in-finland/#city-costs">
          Compare rent and monthly costs across five cities →
        </Link>
      </p>
      {commuting && (
        <p>
          <Link className="text-link" href={`/resources/${commuting.slug}/#commute`}>
            Compare two homes by rent and commuting time →
          </Link>
        </p>
      )}
      <div className="city-grid">
        {cities.map((c) => (
          <article key={c.slug} className="action-panel">
            <h2>
              <Link href={'/cities/' + c.slug + '/'}>{c.name} →</Link>
            </h2>
            <p>{c.tip}</p>
            <small>
              {c.service} · {c.transit} · {c.library} libraries
            </small>
          </article>
        ))}
      </div>
    </main>
  )
}
