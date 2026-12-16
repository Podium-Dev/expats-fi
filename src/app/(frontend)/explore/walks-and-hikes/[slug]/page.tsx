import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { SectionHero } from '@/components/SectionHero'
import { hikeGoogleMapsUrl, hikeHslUrl } from '@/data/hikes'
import { walkDetails, walkPath, walkPlans, walksPath, walksUpdated } from '@/data/walk-plans'
import { displayDate } from '@/lib/display-date'
import { absoluteUrl, breadcrumbJsonLd, publisher, socialMetadata } from '@/lib/seo'
import styles from './walk.module.css'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return walkPlans.map(({ slug }) => ({ slug }))
}

function getWalk(slug: string) {
  return walkDetails(slug) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hike, plan } = getWalk((await params).slug)
  return socialMetadata({ title: plan.title, description: plan.description, path: walkPath(plan.slug), image: hike.image?.src })
}

export default async function WalkPage({ params }: Props) {
  const { plan, hike } = getWalk((await params).slug)
  const other = getWalk(plan.alternative)
  const path = walkPath(plan.slug)
  return (
    <main id="main">
      <JsonLd data={[
        breadcrumbJsonLd([
          { name: 'Home', path: '/' }, { name: 'Explore', path: '/explore/' },
          { name: 'Walks and hikes', path: walksPath }, { name: hike.name, path },
        ]),
        {
          '@context': 'https://schema.org', '@type': 'Article',
          headline: plan.title, description: plan.description, mainEntityOfPage: absoluteUrl(path),
          image: hike.image && absoluteUrl(hike.image.src), author: publisher, publisher,
          datePublished: walksUpdated, dateModified: walksUpdated, citation: plan.sources.map(([, url]) => url),
        },
      ]} />
      <SectionHero eyebrow={hike.area + ' · ' + plan.distance} title={plan.title} intro={plan.intro}
        noteLabel="Before you set off" noteTitle={plan.start} noteBody={plan.access} image={hike.image} />
      <div className={styles.layout}>
        <nav className={styles.tools} aria-label="Plan your walk">
          <strong>{plan.start}</strong>
          <a href={hikeHslUrl(hike)}>Plan with HSL ↗</a>
          <a href={hikeGoogleMapsUrl(hike)}>Driving directions ↗</a>
          <a href={walksPath + '#' + hike.slug}>Facilities and winter notes</a>
          <a href={walksPath + '#fire-safety'}>Check the fire rules</a>
          <a href={walksPath + '#map'}>← All walks on the map</a>
        </nav>
        <article className={styles.story}>
          <p>By <a href="/about/">Expats.fi</a> · Route notes checked <time dateTime={walksUpdated}>{displayDate(walksUpdated)}</time></p>
          {plan.steps.map(([title, copy]) => (
            <section key={title}><h2>{title}</h2><p>{copy}</p></section>
          ))}
          <section>
            <h2>Check before you leave</h2>
            <p>Check the official route notices and your return journey on the day. The photo is illustrative, not a wayfinding reference.</p>
            <ul>{plan.sources.map(([label, url]) => <li key={url}><a href={url}>{label} ↗</a></li>)}</ul>
          </section>
          <a className={styles.next} href={walkPath(other.plan.slug)}>
            <span className="eyebrow">Another walk to try</span>{other.plan.title} →
          </a>
        </article>
      </div>
    </main>
  )
}
