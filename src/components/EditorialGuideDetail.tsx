import { displayDate } from '@/lib/display-date'
import { ArrivalChecklist } from './ArrivalChecklist'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import type { EditorialGuide } from '@/data/editorial-guide'
import { ShareButton } from '@/components/ShareButton'
import { JsonLd } from '@/components/JsonLd'
import { ReadingProgress } from '@/components/ReadingProgress'
import { absoluteUrl, breadcrumbJsonLd, publisher } from '@/lib/seo'

type EditorialGuideDetailProps = {
  guide: EditorialGuide
  guides: EditorialGuide[]
  hubHref: string
  hubLabel: string
  relatedHeading: string
  reviewedAt: string
  sectionExtras?: Record<number, ReactNode>
  beforeIntro?: ReactNode
  extraSection?: ReactNode
  heroImage?: {
    src: string
    position?: string
    credit?: {
      label: string
      href: string
    }
  }
  tone?: 'blue' | 'warm'
}

export function EditorialGuideDetail({ guide, guides, hubHref, hubLabel, relatedHeading, reviewedAt, sectionExtras, beforeIntro, extraSection, heroImage, tone = 'blue' }: EditorialGuideDetailProps) {
  const reviewedLabel = displayDate(reviewedAt)
  const related = guides
    .filter((item) => item.slug !== guide.slug)
    .map((item) => ({
      item,
      score: Number(item.label === guide.label) + (item.tags?.filter((tag) => guide.tags?.includes(tag)).length ?? 0),
    }))
    .sort((a, b) => b.score - a.score || a.item.number.localeCompare(b.item.number))
    .slice(0, 3)
    .map(({ item }) => item)

  return (
    <main id="main" className="family-detail" data-guide-tone={tone}>
      <ReadingProgress />
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.title,
          description: guide.summary,
          mainEntityOfPage: absoluteUrl(`${hubHref}${guide.slug}/`),
          dateModified: reviewedAt,
          author: publisher,
          publisher,
          image: heroImage ? absoluteUrl(heroImage.src) : undefined,
          inLanguage: 'en',
          isAccessibleForFree: true,
        },
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: hubLabel, path: hubHref },
          { name: guide.title, path: `${hubHref}${guide.slug}/` },
        ]),
      ]} />
      <div className="shell family-detail__shell">
        <Link className="back-link" href={hubHref}>← {hubLabel}</Link>
        <header className="family-detail__header" data-has-image={heroImage ? true : undefined}>
          {heroImage && (
            <div className="family-detail__header-media">
              <Image
                src={heroImage.src}
                alt=""
                fill
                priority
                sizes="(max-width: 960px) 100vw, 1200px"
                style={{ objectPosition: heroImage.position ?? 'center' }}
              />
              {heroImage.credit && <a className="family-detail__photo-credit" href={heroImage.credit.href} target="_blank" rel="noreferrer">Photo: {heroImage.credit.label} ↗</a>}
            </div>
          )}
          <div><p className="eyebrow">{guide.number} · {guide.label}</p><h1>{guide.title}</h1><p>{guide.summary}</p>{guide.tags && <div className="explore-card__tags">{guide.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}</div>
          <aside aria-label="Who this guide helps"><span>Best for</span><p>{guide.goodFor}</p><small>Last reviewed <time dateTime={reviewedAt}>{reviewedLabel}</time></small></aside>
        </header>
        <div className="family-detail__actions"><ShareButton contentType="guide" path={`${hubHref}${guide.slug}/`} title={guide.title} text={guide.summary} /></div>

        <div className="family-detail__layout">
          <article className="family-detail__story">
            {guide.slug==='first-90-days-in-finland' && <ArrivalChecklist/>}
            {beforeIntro}
            <div className="family-detail__intro">{guide.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            <section className="family-key-facts" aria-labelledby="key-facts-heading">
              <p className="eyebrow">The quick version</p><h2 id="key-facts-heading">{guide.keyFactsHeading ?? 'A few things worth knowing first'}</h2>
              <ul>{guide.keyFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
            </section>
            {guide.sections.map((section, index) => (
              <section className="family-story-section" id={`guide-section-${index + 1}`} key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.tips && <ol start={1 + guide.sections.slice(0, index).reduce((sum, item) => sum + (item.tips?.length ?? 0), 0)}>
                  {section.tips.map(([heading, copy]) => (
                    <li key={heading}><h3>{heading}</h3><p>{copy}</p></li>
                  ))}
                </ol>}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {sectionExtras?.[index]}
              </section>
            ))}
            <section className="family-insider" aria-labelledby="insider-heading">
              <p className="eyebrow">The insider bits</p><h2 id="insider-heading">What we would tell a mate</h2>
              <ul>{guide.insiderTips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
            </section>
          </article>

          <aside className="family-detail__aside" aria-label="Contents and sources">
            <nav className="family-jump" aria-label="On this page"><strong>On this page</strong>{guide.sections.map((section, index) => <a href={`#guide-section-${index + 1}`} key={section.title}><small>{String(index + 1).padStart(2, '0')}</small><span>{section.title}</span><i aria-hidden="true">↓</i></a>)}</nav>
            <div className="family-source-box"><strong>Official and trusted links</strong><p>Open the source, check the current details and get the job done.</p>{guide.resources.map((resource) => <a href={resource.url} target="_blank" rel="noreferrer" key={resource.title}><span>{resource.title}</span><small>{resource.source} ↗</small></a>)}</div>
            <div className="family-editor-note"><strong>Independent, not official</strong><p>We have joined the pieces together in ordinary English. The linked authority or service always has the final word on current rules and individual decisions.</p></div>
          </aside>
        </div>
      </div>

      {extraSection}

      {related.length > 0 && <section className="family-related">
        <div className="shell section"><div className="section-heading"><div><p className="eyebrow">Keep going</p><h2>{relatedHeading}</h2></div><Link className="text-link" href={hubHref}>Open the full hub <span aria-hidden="true">→</span></Link></div><div className="family-related__grid">{related.map((item) => <Link href={`${hubHref}${item.slug}/`} key={item.slug}><span>{item.number} · {item.label}</span><strong>{item.title}</strong><small>{item.summary}</small></Link>)}</div></div>
      </section>}
    </main>
  )
}
