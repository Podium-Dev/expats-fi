import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { Instrument_Serif, Schibsted_Grotesk } from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { ArrivalGuide } from '@/components/ArrivalGuide'
import { canManageContent } from '@/lib/admin-access'
import { coverFor } from '@/lib/article-cover'
import { getGuideProviders } from '@/lib/content'
import { datesInText, displayDate } from '@/lib/display-date'
import { guideKind } from '@/lib/guide-listings'
import { missingGuideFields } from '@/lib/guide-preview'
import '../../../(frontend)/styles.css'
import './preview.css'

const sans = Schibsted_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-schibsted' })
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-instrument',
})
export const dynamic = 'force-dynamic'
export const metadata = { title: 'Private guide preview · Expats.fi' }

export default async function GuidePreview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^[1-9]\d{0,9}$/.test(id) || Number(id) > 2147483647) notFound()
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!canManageContent(user)) notFound()

  const {
    docs: [article],
  } = await payload.find({
    collection: 'articles',
    user,
    overrideAccess: false,
    depth: 1,
    draft: true,
    limit: 1,
    where: { id: { equals: Number(id) } },
  })
  const kind = guideKind(article?.slug)
  if (!article || !kind) notFound()
  const { arrival: guide } = article
  const issues = missingGuideFields(article)
  const cover = coverFor(article)
  const providers = issues.length ? [] : await getGuideProviders(article.id)
  return (
    <main className={sans.variable + ' ' + sans.className + ' ' + serif.variable + ' guide-preview'}>
      <div className="shell">
        <div className="guide-preview__status">
          <p className="eyebrow">
            Private preview · {article._status === 'draft' ? 'Saved draft' : 'Published guide'}
          </p>
          <Link prefetch={false} href={'/admin/collections/articles/' + id}>
            Edit guide
          </Link>
          <Link prefetch={false} href="/admin/collections/guide-providers">
            Manage providers
          </Link>
        </div>
        {issues.length || !guide ? (
          <section>
            <h1>Complete the saved draft</h1>
            <p>These sections need attention before the guide can be previewed.</p>
            <ul>
              {issues.map((issue) => (
                <li key={issue}>{issue}</li>
              ))}
            </ul>
          </section>
        ) : (
          <>
            <p className="guide-preview__note">
              Showing the latest saved copy with today’s published listings. Provider links are disabled. Save
              changes in Payload and reload to check them here.
            </p>
            <div className="detail-shell article-page arrival-page">
              <header className={'article-page__header' + (cover ? ' article-page__header--with-image' : '')}>
                <div className="article-page__intro">
                  <p className="eyebrow">{article.category}</p>
                  <h1>{datesInText(article.title)}</h1>
                  <p className="article-page__description">{datesInText(article.description)}</p>
                  <div className="article-page__meta">
                    {article.publishedAt && <span>Publication date {displayDate(article.publishedAt)}</span>}
                    {guide.checkedAt && <span>Provider pages checked {displayDate(guide.checkedAt)}</span>}
                    {article.reviewedAt && (
                      <span>
                        Last reviewed {displayDate(article.reviewedAt)}
                        {article.reviewedBy ? ' by ' + article.reviewedBy : ''}
                      </span>
                    )}
                  </div>
                  <div className="article-page__actions">
                    <a className="button" href="#compare">
                      Compare costs ↓
                    </a>
                  </div>
                </div>
                {cover && (
                  <figure className="article-page__hero">
                    <Image
                      alt={cover.alt}
                      fill
                      priority
                      sizes="(max-width: 960px) 100vw, 42vw"
                      src={cover.src}
                    />
                  </figure>
                )}
              </header>
              <ArrivalGuide
                kind={kind}
                guide={guide}
                content={article.content}
                providers={providers}
                officialLink={article.officialLink}
                preview
              />
            </div>
          </>
        )}
      </div>
    </main>
  )
}
