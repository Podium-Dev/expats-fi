import Link from 'next/link'
import { JsonLd } from './JsonLd'
import { datesChecked } from '@/data/holiday-dates'
import { displayDate } from '@/lib/display-date'
import { absoluteUrl, breadcrumbJsonLd, publisher } from '@/lib/seo'
import './planning-dates.css'

export function DatesHeader({
  title,
  path,
  intro,
  parent,
  note,
}: {
  title: string
  path: string
  intro: string
  parent: { name: string; path: string }
  note: string
}) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, parent, { name: title, path }]),
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            url: absoluteUrl(path),
            name: title,
            description: intro,
            inLanguage: 'en',
            lastReviewed: datesChecked,
            publisher,
          },
        ]}
      />
      <header className="planning-intro">
        <div>
          <Link className="back-link" href={parent.path}>
            ← {parent.name}
          </Link>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        <aside aria-label="Source and scope">
          <span className="eyebrow">Checked {displayDate(datesChecked)}</span>
          <p>{note}</p>
          <a href="#sources">See sources ↓</a>
        </aside>
      </header>
    </>
  )
}
