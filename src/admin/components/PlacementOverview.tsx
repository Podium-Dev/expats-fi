import Link from 'next/link'
import { PlacementPlanner } from './PlacementPlanner'
import { bookingRows } from '@/lib/placement-planner'
import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import { canManageContent } from '@/lib/admin-access'
import { displayDate } from '@/lib/display-date'
import { guideSlugs } from '@/lib/guide-listings'
import { activitySummary } from '@/lib/provider-activity'
import { readProviderReport } from '@/lib/provider-report'
import { sponsorWindow } from '@/lib/sponsor-report'
import { reviewPlacements } from '@/lib/placement-review'

const providers = '/admin/collections/guide-providers'
const articles = '/admin/collections/articles'
async function load() {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!canManageContent(user)) return null
  const options = { overrideAccess: false, user, pagination: false, depth: 0 }
  const listing = {
    ...options,
    collection: 'guide-providers' as const,
    select: { internalNotes: false as const },
  }
  const [guides, current, latest, report] = await Promise.all([
    payload.find({
      ...options,
      collection: 'articles',
      draft: false,
      select: { title: true, slug: true, _status: true },
      where: { slug: { in: Object.values(guideSlugs) } },
    }),
    payload.find({ ...listing, draft: false }),
    payload.find({ ...listing, draft: true }),
    readProviderReport(payload, 30).catch(() => null),
  ])
  const summary = reviewPlacements(guides.docs, current.docs, latest.docs)
  const reports = current.docs.flatMap((row) => {
    if (
      row.placement !== 'sponsored' ||
      row._status !== 'published' ||
      !sponsorWindow(row.startsOn, row.endsOn, summary.today)
    )
      return []
    const guide = summary.guides.find((g) => g.id === row.guide)
    return guide ? [{ id: row.id, name: row.name, guide: guide.title }] : []
  })
  return {
    ...summary,
    bookings: bookingRows(current.docs, latest.docs),
    reports,
    clicks: report ? activitySummary(report.rows) : null,
  }
}
export async function PlacementOverview() {
  const review = await load().catch(() => undefined)
  if (review === null) return null
  if (!review)
    return (
      <p>
        Placement summary unavailable. <Link href={providers}>Check listings in Payload</Link>
      </p>
    )
  const { guides, ending, today, scheduled, active, paused, expired, dates, warnings, drafts } = review
  return (
    <section className="expats-admin-dashboard__panel placement-overview" aria-labelledby="placement-title">
      <div className="expats-admin-dashboard__panel-heading placement-top">
        <div>
          <p className="expats-admin-dashboard__eyebrow">
            Comparison guides · Helsinki · {displayDate(today)}
          </p>
          <h3 id="placement-title">Provider placements</h3>
        </div>
        <Link href={providers} className="expats-admin-dashboard__panel-link">
          Manage listings →
        </Link>
      </div>
      <div className="placement-content">
        <div className="placement-stats">
          {[
            [active, 'Sponsored now'],
            [scheduled, 'Scheduled'],
            [ending, 'Ending within 14 days'],
            [paused, 'Paused'],
            [expired, 'Expired'],
          ].map(([n, label]) => (
            <div key={label}>
              <strong>{n}</strong> {label}
            </div>
          ))}
        </div>
        {warnings.map((item) => (
          <p key={item.id + item.message} className="placement-warning">
            <Link href={providers + '/' + item.id}>{item.name}</Link> · {item.message}
          </p>
        ))}
        {guides.map((guide) => (
          <div className="placement-guide" key={guide.id}>
            <div>
              <Link href={articles + '/' + guide.id}>{guide.title}</Link>
              <small>
                {guide.editorial} editorial · {guide.sponsored} sponsored ·{' '}
                <a href={'/guide-preview/' + guide.id + '/'} target="_blank" rel="noreferrer">
                  Preview saved guide ↗
                </a>
              </small>
            </div>
            <Link href={providers + '?where[guide][equals]=' + guide.id}>Providers</Link>
            <Link href={'/resources/' + guide.slug + '/#providers'}>View guide ↗</Link>
          </div>
        ))}
        {!guides.length && <p>No comparison guides are published.</p>}
        {guides.length > 0 && <PlacementPlanner today={today} guides={guides} bookings={review.bookings} />}
        {dates.length > 0 && (
          <details open={ending > 0}>
            <summary>Booking calendar ({dates.length})</summary>
            {dates.map((item) => (
              <div className="placement-line" key={item.id}>
                <div>
                  <Link href={providers + '/' + item.id}>{item.name}</Link>
                  <small>
                    {item.guide} ·{' '}
                    <a href={'/placement-preview/' + item.id + '/'} target="_blank" rel="noreferrer">
                      Preview dates ↗
                    </a>
                  </small>
                </div>
                <strong>
                  {item.state}{' '}
                  {item.days === 0 ? 'today' : item.days === 1 ? 'tomorrow' : displayDate(item.date)}
                </strong>
              </div>
            ))}
            <p>Bookings run through the last day shown, in Helsinki time. Publish a date change to renew.</p>
          </details>
        )}
        <details>
          <summary>Sponsor reports ({review.reports.length})</summary>
          {review.reports.length === 0 ? (
            <p>Reports become available on the first day of a published sponsored booking.</p>
          ) : (
            <>
              <p>
                Includes sponsored clicks only. Save the report before changing a booking’s dates, guide or
                placement.
              </p>
              {review.reports.map((r) => (
                <div className="placement-line" key={r.id}>
                  <div>
                    <strong>{r.name}</strong>
                    <small>{r.guide}</small>
                  </div>
                  <a href={'/placement-report/' + r.id + '/'} target="_blank" rel="noreferrer">
                    Open report ↗
                  </a>
                </div>
              ))}
            </>
          )}
        </details>
        <details className="placement-report">
          <summary>Provider clicks · last 30 days</summary>
          {review.clicks === null ? (
            <p>Click totals are unavailable.</p>
          ) : (
            <>
              {review.clicks.length === 0 ? (
                <p>No provider clicks recorded with analytics consent in this period.</p>
              ) : (
                review.clicks.map((row) => (
                  <div
                    className="placement-line"
                    key={[row.guideId, row.providerId, row.placement].join('/')}
                  >
                    <div>
                      <Link href={providers + '/' + row.providerId}>{row.name}</Link>
                      <small>
                        {row.title} · {row.placement}
                      </small>
                    </div>
                    <span>
                      Button <strong>{row.button}</strong> · Service details <strong>{row.details}</strong>
                    </span>
                  </div>
                ))
              )}
              <p>
                Counts include repeat visits and exclude visitors using essential storage only. A click does
                not confirm an enquiry or booking.
              </p>
              <p>
                <a href="/api/provider-activity/" download>
                  Download 90 days of daily clicks (CSV)
                </a>
              </p>
            </>
          )}
        </details>
        {drafts.length > 0 && (
          <details>
            <summary>Unpublished changes ({drafts.length})</summary>
            {drafts.map((item) => (
              <div className="placement-line" key={item.id}>
                <Link href={providers + '/' + item.id}>{item.name}</Link>
                <a href={'/placement-preview/' + item.id + '/'} target="_blank" rel="noreferrer">
                  Preview draft ↗
                </a>
                <span>{item.published ? 'Previous publication still applies' : 'Draft only'}</span>
              </div>
            ))}
          </details>
        )}
      </div>
    </section>
  )
}
