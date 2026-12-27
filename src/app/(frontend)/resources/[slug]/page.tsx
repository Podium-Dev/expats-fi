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

import { GuideReferences } from '@/components/GuideReferences'
import { GuideOutline, sectionLinks } from '@/components/GuideOutline'
import { guideOutline } from '@/lib/guide-outline'
import { CommuteCost } from '@/components/CommuteCost'
import { ApartmentBudget } from '@/components/ApartmentBudget'
import { VatAmount } from '@/components/VatAmount'
import { TaxCeiling } from '@/components/TaxCeiling'
import { CreditComparison } from '@/components/CreditComparison'
import { MonthlyTemperatures } from '@/components/MonthlyTemperatures'
import { DaylightPlanner } from '@/components/DaylightPlanner'
import { finlandDay } from '@/lib/daylight'
import { AirportNotes, BroadbandNotes } from '@/components/ArrivalNotes'
import { HousingTerms } from '@/components/HousingTerms'
import { TeamStay } from '@/components/TeamStay'
import {PocketChecklist} from '@/components/PocketChecklist'
import {articleChecklist} from '@/lib/article-checklists'
import { ArrivalGuide } from '@/components/ArrivalGuide'
import { ArticleCard } from '@/components/ArticleCard'
import { SaveArticleButton } from '@/components/SaveArticleButton'
import { JsonLd } from '@/components/JsonLd'
import { ReadingProgress } from '@/components/ReadingProgress'
import { ShareButton } from '@/components/ShareButton'
import { getArticle, getArticles, getGuideProviders } from '@/lib/content'
import { getCurrentMember } from '@/lib/member-auth'
import { demoteEmbeddedH1Headings } from '@/lib/rich-text'
import { getSavedArticleIds } from '@/lib/saved-articles'
import { articleJourneyLinks, articleSeoDescription, articleSeoTitle } from '@/lib/article-journeys'
import { relatedGuides } from '@/lib/related-guides'
import { guideKind } from '@/lib/guide-listings'
import { coverFor } from '@/lib/article-cover'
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
  const articleImage = coverFor(article)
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
  const body = demoteEmbeddedH1Headings(formatRichDates(guideContent(article.content,description)))
  const checklist = articleChecklist(slug,body)
  const airport = slug === 'guide-travel-finland-public-transport'
  const broadband = slug === 'guide-telecommunications-and-media-isp'
  const seasons = slug === 'guide-living-in-finland-seasons'
  const commuting = slug === 'guide-living-in-finland-city-by-city'
  const purchase = slug === 'guide-housing-buying-property-in-finland'
  const vat = slug === 'guide-shopping-in-finland-sales-tax' || slug === 'guide-entrepreneurship-taxation'
  const tax = slug === 'guide-living-in-finland-tax'
  const credit = slug === 'guide-finance-loans'
  const articleTool = airport ? <AirportNotes />
    : broadband ? <BroadbandNotes />
    : seasons ? <><DaylightPlanner today={finlandDay(new Date())} /><MonthlyTemperatures /></>
    : commuting ? <CommuteCost />
    : purchase ? <ApartmentBudget />
    : vat ? <VatAmount receipt={slug === 'guide-shopping-in-finland-sales-tax'} />
    : tax ? <TaxCeiling />
    : credit ? <CreditComparison />
    : null
  const hasHousingTerms = slug === 'guide-housing-real-estate-terms'
  const hasRoomPlan = slug === 'guide-housing-project-accommodation-in-finland'
  const jobSearch = article.slug === 'guide-employment-finding-work'
  const outline = guideOutline(body.root.children, jobSearch && Boolean(article.reviewedAt))
  const converters = sectionLinks(outline)
  const renderBody = (start=0,end?:number) => (
    <RichText converters={converters} data={{...body,root:{...body.root,children:body.root.children.slice(start,end)}} as SerializedEditorState} />
  )
  const member = await getCurrentMember(await headers())
  const source=sourceFor(article.slug)
  const kind = guideKind(article.slug)
  const guide = kind && article.arrival?.providersTitle ? article.arrival : null
  const providers = guide ? await getGuideProviders(article.id) : []
  const saved = member ? (await getSavedArticleIds(member.id)).has(article.id) : false
  const publishedDate = displayDate(article.publishedAt)
  const updatedDate = displayDate(article.updatedAt)
  const wasUpdated = publishedDate !== updatedDate
  const categoryArticles = await getArticles({ category: article.category })
  const journeyLinks = articleJourneyLinks[article.slug] ?? []
  const relatedArticles = relatedGuides(article.slug, categoryArticles, guide?.links ?? journeyLinks)
  const articleImage = coverFor(article)
  const schemaImage = absoluteUrl(articleImage?.src ?? '/images/heroes/resources-documents-laptop.webp')

  return (
    <main id="main">
      <ReadingProgress />
      <div className={kind ? 'shell detail-shell article-page arrival-page' : 'shell detail-shell article-page'}>
        <JsonLd data={[
          { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, datePublished: article.publishedAt, dateModified: article.updatedAt, articleSection: article.category, mainEntityOfPage: absoluteUrl(`/resources/${article.slug}/`), author: publisher, publisher, image: schemaImage, inLanguage: 'en', isAccessibleForFree: true },
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/resources/' }, { name: title, path: `/resources/${article.slug}/` }]),
        ]} />
        <Link className="back-link" href="/resources/">← All Finland guides</Link>
        <header className={`article-page__header${articleImage ? ' article-page__header--with-image' : ''}`}>
          <div className="article-page__intro"><p className="eyebrow">{article.category}</p><h1>{datesInText(title)}</h1><p className="article-page__description">{datesInText(description)}</p><div className="article-page__meta"><span>Published {publishedDate}</span>{!kind && wasUpdated && <span>Updated {updatedDate}</span>}{kind ? (guide?.checkedAt && <span>Provider pages checked {displayDate(guide.checkedAt)}</span>) : <><span>{article.readingMinutes} min read</span><span>General guidance</span></>}{article.reviewedAt&&<span>Last reviewed {displayDate(article.reviewedAt)}{article.reviewedBy?' by '+article.reviewedBy:''}</span>}</div><div className="article-page__actions">{guide && <a className="button" href="#compare">Compare costs ↓</a>}{commuting && <a className="button" href="#commute">Compare two commutes ↓</a>}{purchase && <a className="button" href="#housing-costs">Estimate buying costs ↓</a>}{vat && <a className="button" href="#vat">Calculate VAT ↓</a>}{tax && <a className="button" href="#income-ceiling">Check income limit ↓</a>}{credit && <a className="button" href="#repayments">Compare repayments ↓</a>}{seasons && <a className="button" href="#temperatures">Monthly temperatures ↓</a>}{seasons && <a className="button" href="#daylight">Compare daylight ↓</a>}{airport && <a className="button" href="#airport-plan">Plan your arrival ↓</a>}{broadband && <a className="button" href="#ask-landlord">Ask the landlord ↓</a>}{hasHousingTerms && <a className="button" href="#read-ad">Decode an advert ↓</a>}{hasRoomPlan && <a className="button" href="#room-plan">Plan rooms ↓</a>}{checklist && <a className="button" href="#checklist">Use checklist ↓</a>}<SaveArticleButton articleSlug={article.slug} initialSaved={saved} /><ShareButton contentType="guide" path={`/resources/${article.slug}/`} title={title} text={description} /></div></div>
          {articleImage && <figure className="article-page__hero"><Image alt={articleImage.alt} fill priority sizes="(max-width: 960px) 100vw, 42vw" src={articleImage.src} />{articleImage.credit && <figcaption>{articleImage.creditUrl ? <a href={articleImage.creditUrl} rel="noreferrer" target="_blank">Photo: {articleImage.credit}</a> : articleImage.credit}</figcaption>}</figure>}
        </header>
        {kind && guide ? <ArrivalGuide key={kind} kind={kind} content={article.content} guide={guide} providers={providers} officialLink={article.officialLink}/> : <div className="article-page__layout">
          <article className="prose">
            <GuideOutline sections={outline.sections} />
            {jobSearch && !article.reviewedAt && (
              <section aria-labelledby="job-search-english">
                <h2 id="job-search-english">Where can I find English-speaking jobs in Finland?</h2>
                <p>Start with <a href="https://www.workinfinland.com/en/open-jobs/">Work in Finland</a> for roles aimed at English speakers. Then try <a href="https://tyomarkkinatori.fi/en">Job Market Finland</a> and the careers pages of employers in the towns you’d actually move to.</p>
                <p>Before you spend Sunday writing applications, pick five ads for the same job. Write down which skills come up again and again, which languages are essential and which are a bonus. If the ad is in English but the role involves customers, ask which language you’ll use with them.</p>
                <h3>What should I put in my application if I’m still abroad?</h3>
                <p>Give the employer a date, a location and an example of work you’ve done. For example: “I’m moving to Turku in March and can interview by video now. In my current role I handle bookings for a 40-room hotel in English and Spanish.” Add your actual right-to-work situation and what you can do in Finnish or Swedish today.</p>
                <p><Link href="/start-here/moving-to-finland-without-speaking-finnish/">What else can you do in English when you arrive?</Link></p>
              </section>
            )}
            {(source||article.officialLink) && <section className="action-panel"><h2>Start here</h2>{source&&!article.officialLink&&<p>{source[3]}</p>}<a data-analytics-event="official_source_clicked" data-analytics-label={article.slug} href={article.officialLink||source?.[2]}>{article.officialLink?'Official guidance':source?.[1]} ↗</a></section>}
            {hasHousingTerms && <HousingTerms />}
            {checklist ? <>
              {articleTool && checklist.index >= 2 ? <>
                  {renderBody(0,2)}
                  {articleTool}
                  {renderBody(2,checklist.index)}
                </> : <>{renderBody(0,checklist.index)}{articleTool}</>}
              <PocketChecklist key={slug} title={checklist.title} items={checklist.items} slug={slug} />
              {renderBody(checklist.index+1)}
            </> : <>{renderBody()}{articleTool}</>}
            {hasRoomPlan && <TeamStay />}
            <GuideReferences slug={article.slug} body={body} first={
              article.officialLink ? {url:article.officialLink,label:'Official guidance'} :
              source ? {url:source[2],label:source[1]} : undefined
            } />
            <GuideDiscussion category={article.category}/>
          </article>
          <aside className="article-aside" aria-label="Guide information">
            <div>
              <strong>About this guide</strong>
              <p>Published by <Link href="/about/">Expats.fi</Link>, an independent guide to life in Finland. <a href="#guide-references">Links and corrections ↓</a></p>
            </div>
            {journeyLinks.length > 0 && <nav className="article-next-steps" aria-label="Next useful steps"><strong>Next useful steps</strong>{journeyLinks.map((item) => <Link href={item.href} key={item.href}><span>{item.title}</span><small>{item.description}</small></Link>)}</nav>}<div><strong>Check before acting</strong><p>Rules, prices and available services can change. Confirm important decisions with the relevant Finnish authority.</p></div></aside>
        </div>}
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
