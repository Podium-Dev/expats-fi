import { datesInText, displayDate, formatRichDates } from '@/lib/display-date'
import { guideContent,sourceFor } from '@/lib/guide-review'
import { GuideDiscussion } from '@/components/GuideDiscussion'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'

import { ArticleCard } from '@/components/ArticleCard'
import { SaveArticleButton } from '@/components/SaveArticleButton'
import { JsonLd } from '@/components/JsonLd'
import { ReadingProgress } from '@/components/ReadingProgress'
import { ShareButton } from '@/components/ShareButton'
import { getArticle, getArticles } from '@/lib/content'
import { getCurrentMember } from '@/lib/member-auth'
import { demoteEmbeddedH1Headings } from '@/lib/rich-text'
import { getSavedArticleIds } from '@/lib/saved-articles'
import { articleJourneyLinks, articleSeoDescription, articleSeoTitle } from '@/lib/article-journeys'
import { articleImages } from '@/lib/article-images'
import { retiredArticleDestination } from '@/lib/article-lifecycle'
import { absoluteUrl, breadcrumbJsonLd, publisher, seoDescription } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const replacement = retiredArticleDestination(slug)
  if (replacement) permanentRedirect(replacement)
  const article = await getArticle(slug)
  if (!article) return {}
  const title = articleSeoTitle(article.slug, article.title)
  const description = seoDescription(articleSeoDescription(article.slug, article.description))
  const articleImage = articleImages[article.slug]
  const socialImage = absoluteUrl(articleImage?.src ?? '/images/heroes/resources-documents-laptop.webp')
  return {
    title,
    description,
    alternates: { canonical: `/resources/${article.slug}/` },
    openGraph: { title, description, type: 'article', url: `/resources/${article.slug}/`, publishedTime: article.publishedAt, modifiedTime: article.updatedAt, images: [socialImage] },
    twitter: { card: 'summary_large_image', title, description, images: [socialImage] },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const replacement = retiredArticleDestination(slug)
  if (replacement) permanentRedirect(replacement)
  const article = await getArticle(slug)
  if (!article) notFound()
  const title = articleSeoTitle(article.slug, article.title)
  const description = articleSeoDescription(article.slug, article.description)
  const member = await getCurrentMember(await headers())
  const source=sourceFor(article.slug)
  const saved = member ? (await getSavedArticleIds(member.id)).has(article.id) : false
  const publishedDate = displayDate(article.publishedAt)
  const updatedDate = displayDate(article.updatedAt)
  const wasUpdated = publishedDate !== updatedDate
  const categoryArticles = await getArticles({ category: article.category })
  const currentIndex = categoryArticles.findIndex((candidate) => candidate.slug === article.slug)
  const relatedArticles = currentIndex < 0
    ? categoryArticles.filter((candidate) => candidate.slug !== article.slug).slice(0, 3)
    : Array.from({ length: Math.min(3, categoryArticles.length - 1) }, (_, offset) =>
        categoryArticles[(currentIndex + offset + 1) % categoryArticles.length],
      )
  const journeyLinks = articleJourneyLinks[article.slug] ?? []
  const articleImage = articleImages[article.slug]
  const schemaImage = absoluteUrl(articleImage?.src ?? '/images/heroes/resources-documents-laptop.webp')

  return (
    <main id="main">
      <ReadingProgress />
      <div className="shell detail-shell article-page">
        <JsonLd data={[
          { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, datePublished: article.publishedAt, dateModified: article.updatedAt, articleSection: article.category, mainEntityOfPage: absoluteUrl(`/resources/${article.slug}/`), author: publisher, publisher, image: schemaImage, inLanguage: 'en', isAccessibleForFree: true },
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/resources/' }, { name: title, path: `/resources/${article.slug}/` }]),
        ]} />
        <Link className="back-link" href="/resources/">← All Finland guides</Link>
        <header className={`article-page__header${articleImage ? ' article-page__header--with-image' : ''}`}>
          <div className="article-page__intro"><p className="eyebrow">{article.category}</p><h1>{datesInText(title)}</h1><p className="article-page__description">{datesInText(description)}</p><div className="article-page__meta"><span>Published {publishedDate}</span>{wasUpdated && <span>Updated {updatedDate}</span>}<span>{article.readingMinutes} min read</span><span>General guidance</span>{article.reviewedAt&&<span>Last reviewed {displayDate(article.reviewedAt)}{article.reviewedBy?' by '+article.reviewedBy:''}</span>}</div><div className="article-page__actions"><SaveArticleButton articleSlug={article.slug} initialSaved={saved} /><ShareButton contentType="guide" path={`/resources/${article.slug}/`} title={title} text={description} /></div></div>
          {articleImage && <figure className="article-page__hero"><Image alt={articleImage.alt} fill priority sizes="(max-width: 960px) 100vw, 42vw" src={articleImage.src} /><figcaption>{articleImage.creditUrl ? <a href={articleImage.creditUrl} rel="noreferrer" target="_blank">Photo: {articleImage.credit}</a> : articleImage.credit}</figcaption></figure>}
        </header>
        <div className="article-page__layout">
          <article className="prose">
            {article.slug === 'guide-employment-finding-work' && (
              <section aria-labelledby="job-search-english">
                <h2 id="job-search-english">Where can I find English-speaking jobs in Finland?</h2>
                <p>Start with <a href="https://www.workinfinland.com/en/wif/open-jobs/">Work in Finland</a> for roles aimed at English speakers. Then try <a href="https://tyomarkkinatori.fi/en">Job Market Finland</a> and the careers pages of employers in the towns you’d actually move to.</p>
                <p>Before you spend Sunday writing applications, pick five ads for the same job. Write down which skills come up again and again, which languages are essential and which are a bonus. If the ad is in English but the role involves customers, ask which language you’ll use with them.</p>
                <h3>What should I put in my application if I’m still abroad?</h3>
                <p>Give the employer a date, a location and an example of work you’ve done. For example: “I’m moving to Turku in March and can interview by video now. In my current role I handle bookings for a 40-room hotel in English and Spanish.” Add your actual right-to-work situation and what you can do in Finnish or Swedish today.</p>
                <p><Link href="/start-here/moving-to-finland-without-speaking-finnish/">What else can you do in English when you arrive?</Link></p>
              </section>
            )}
            {(source||article.officialLink) && <section className="action-panel"><h2>Start here</h2>{source&&!article.officialLink&&<p>{source[3]}</p>}<a data-analytics-event="official_source_clicked" data-analytics-label={article.slug} href={article.officialLink||source?.[2]}>{article.officialLink?'Official guidance':source?.[1]} ↗</a></section>}
            <RichText data={demoteEmbeddedH1Headings(formatRichDates(guideContent(article.content,description))) as SerializedEditorState} />
            <GuideDiscussion category={article.category}/>
          </article>
          <aside className="article-aside"><div><strong>About this guide</strong><p>{article.sourceUrl?.includes('expats.fi') ? 'This is part of the original Expats.fi guide library, kept here and updated as the practical details change.' : 'This is an original Expats.fi editorial guide, written as a practical starting point for life in Finland.'}</p></div>{journeyLinks.length > 0 && <nav className="article-next-steps" aria-label="Next useful steps"><strong>Next useful steps</strong>{journeyLinks.map((item) => <Link href={item.href} key={item.href}><span>{item.title}</span><small>{item.description}</small></Link>)}</nav>}<div><strong>Check before acting</strong><p>Rules, prices and available services can change. Confirm important decisions with the relevant Finnish authority.</p></div></aside>
        </div>
      </div>
      {relatedArticles.length > 0 && (
        <section className="detail-related" aria-labelledby="related-guides-heading">
          <div className="shell section">
            <div className="section-heading">
              <div><p className="eyebrow">Keep going</p><h2 id="related-guides-heading">More help with {article.category.toLowerCase()}.</h2></div>
              <Link className="text-link" href="/resources/">Browse every guide <span aria-hidden="true">→</span></Link>
            </div>
            <div className="article-grid">{relatedArticles.map((relatedArticle) => <ArticleCard article={relatedArticle} key={relatedArticle.slug} />)}</div>
          </div>
        </section>
      )}
    </main>
  )
}
