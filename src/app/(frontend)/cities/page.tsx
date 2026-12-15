import Link from 'next/link'
import { cities } from '@/data/cities'
export const metadata = {
  title: 'City guides for newcomers to Finland',
  description: 'Find local advice, transport and community services in six Finnish cities.',
  alternates: { canonical: '/cities/' },
}
export default function CityIndex() {
  return (
    <main id="main" className="shell section">
      <p className="eyebrow">Across Finland</p>
      <h1>Find your city</h1>
      <p>Start with local advice, transport and places to ask a question.</p>
      <p><Link className="text-link" href="/start-here/cost-of-living-in-finland/#city-costs">Compare rent and monthly costs across five cities →</Link></p>
      <div className="city-grid">
        {cities.map((c) => (
          <article key={c.slug} className="action-panel">
            <h2>
              <Link href={'/cities/' + c.slug + '/'}>{c.name} →</Link>
            </h2>
            <p>{c.tip}</p>
            <small>
              {c.service} · {c.transit}
            </small>
          </article>
        ))}
      </div>
    </main>
  )
}
