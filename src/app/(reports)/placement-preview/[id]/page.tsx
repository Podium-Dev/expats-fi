import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { Schibsted_Grotesk } from 'next/font/google'
import { getPayload } from 'payload'
import config from '@payload-config'
import { canManageContent } from '@/lib/admin-access'
import { guideKind, validDay } from '@/lib/guide-listings'
import { displayDate } from '@/lib/display-date'
import { helsinkiDateKey } from '@/lib/events'
import { previewDay, previewListings } from '@/lib/placement-preview'
import { ProviderListings } from '@/components/ProviderListings'
import '../../../(frontend)/styles.css'
import '@/components/arrival-guide.css'
import './preview.css'

const font = Schibsted_Grotesk({ subsets: ['latin'], display: 'swap' })
export const dynamic = 'force-dynamic'
export const metadata = { title: 'Private provider preview · Expats.fi' }

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ day?: string | string[] }> }
export default async function ListingPreview({ params, searchParams }: Props) {
  const { id } = await params
  if (!/^[1-9]\d{0,9}$/.test(id) || Number(id) > 2147483647) notFound()
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!canManageContent(user)) notFound()
  const read = { overrideAccess: false, user, depth: 0 }
  const providers = {
    ...read,
    collection: 'guide-providers' as const,
    select: { internalNotes: false as const },
  }
  const {
    docs: [row],
  } = await payload.find({ ...providers, draft: true, limit: 1, where: { id: { equals: Number(id) } } })
  if (!row) notFound()
  const edit = '/admin/collections/guide-providers/' + id
  const path = '/placement-preview/' + id + '/'
  const guideId = row.guide
  const guide =
    typeof guideId === 'number'
      ? (
          await payload.find({
            ...read,
            collection: 'articles',
            draft: false,
            limit: 1,
            where: { id: { equals: guideId } },
            select: { title: true, slug: true, _status: true },
          })
        ).docs[0]
      : null
  const kind = guideKind(guide?.slug)
  if (!guide || !kind || guide._status !== 'published') {
    return (
      <main className={font.className + ' shell listing-preview'}>
        <p className="eyebrow">Private preview</p>
        <h1>Choose a published guide</h1>
        <p>The listing needs a published comparison guide before it can appear.</p>
        <a href={edit}>Edit this listing</a>
      </main>
    )
  }
  const { docs: current } = await payload.find({
    ...providers,
    pagination: false,
    draft: false,
    where: { and: [{ guide: { equals: guide.id } }, { _status: { equals: 'published' } }] },
  })
  const today = helsinkiDateKey()
  const requested = (await searchParams).day
  const day = previewDay(row, today, requested)
  const { visible, cards, warnings, reasons } = previewListings(row, current, day)
  const booked =
    row.placement === 'sponsored' &&
    validDay(row.startsOn) &&
    validDay(row.endsOn) &&
    row.startsOn <= row.endsOn
  return (
    <main className={font.className + ' shell listing-preview'}>
      <div className="preview-nav">
        <p className="eyebrow">Expats.fi · Private preview</p>
        <a href={edit}>Edit listing</a>
        <a href={'/resources/' + guide.slug + '/#providers'}>View public guide ↗</a>
      </div>
      <h1>{row.name || 'Untitled provider'}</h1>
      <p>
        {row._status === 'draft' ? 'Saved draft' : 'Published version'} · {guide.title}
      </p>
      <div className="preview-check">
        <div>
          <strong>
            {visible ? 'Would appear' : 'Would be hidden'} on {displayDate(day)}
          </strong>
          <p>
            Shows the saved version as if published. Other listings use their published versions. Provider
            links are disabled here.
          </p>
          {booked && (
            <p>
              Sponsored from {displayDate(row.startsOn!)} through {displayDate(row.endsOn!)}.
            </p>
          )}
          {[...reasons, ...warnings].map((message) => (
            <p key={message} className="preview-notice">
              {message}
            </p>
          ))}
          {requested !== undefined && requested !== day && (
            <p className="preview-notice">Invalid date. Showing the default date instead.</p>
          )}
        </div>
        <form method="get" action={path}>
          <label>
            Preview date in Helsinki
            <input
              type="date"
              name="day"
              key={day}
              min="0001-01-01"
              max="9999-12-31"
              required
              defaultValue={day}
            />
          </label>
          <button className="button">Check date</button>
          <div>
            <a href={path + '?day=' + today}>Today</a>
            {booked && (
              <>
                <a href={path + '?day=' + row.startsOn}>First day</a>
                <a href={path + '?day=' + row.endsOn}>Last day</a>
              </>
            )}
          </div>
        </form>
      </div>
      <div className="arrival-guide">
        <section className="arrival-providers">
          <h2>Listings on {displayDate(day)}</h2>
          {visible && <p>The outline marks the listing you’re reviewing.</p>}
          {cards.length ? (
            <ProviderListings providers={cards} kind={kind} previewId={row.id} />
          ) : (
            <p>No providers would appear on this date.</p>
          )}
        </section>
      </div>
    </main>
  )
}
