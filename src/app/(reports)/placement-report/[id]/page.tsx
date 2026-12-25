import Link from 'next/link'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { canManageContent } from '@/lib/admin-access'
import { guideKind } from '@/lib/guide-listings'
import { displayDate } from '@/lib/display-date'
import { helsinkiDateKey } from '@/lib/events'
import { activityCsv } from '@/lib/provider-activity'
import { sponsoredRows } from '@/lib/provider-report'
import { dailyClicks, selectWindow, sponsorWindow } from '@/lib/sponsor-report'
import { Actions } from './Actions'
import './report.css'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ from?: string | string[]; to?: string | string[] }>
}
export default async function ReportPage({ params, searchParams }: Props) {
  const { id } = await params
  if (!/^[1-9]\d{0,9}$/.test(id) || Number(id) > 2147483647) notFound()
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!canManageContent(user)) notFound()
  const options = { overrideAccess: false, user, depth: 0, limit: 1, draft: false }
  const {
    docs: [provider],
  } = await payload.find({
    ...options,
    collection: 'guide-providers',
    where: { id: { equals: Number(id) } },
    select: { name: true, guide: true, placement: true, startsOn: true, endsOn: true, _status: true },
  })
  if (
    !provider ||
    provider._status !== 'published' ||
    provider.placement !== 'sponsored' ||
    typeof provider.guide !== 'number'
  )
    notFound()
  const now = new Date()
  const today = helsinkiDateKey(now)
  const bounds = sponsorWindow(provider.startsOn, provider.endsOn, today)
  if (!bounds) notFound()
  const {
    docs: [guide],
  } = await payload.find({
    ...options,
    collection: 'articles',
    where: { id: { equals: provider.guide } },
    select: { title: true, slug: true, _status: true },
  })
  if (!guide || guide._status !== 'published' || !guideKind(guide.slug)) notFound()
  const { from, to } = await searchParams
  const period = selectWindow(bounds, from, to)
  const reset = '/placement-report/' + id + '/'
  if (!period)
    return (
      <main>
        <p role="alert">
          Choose dates within the elapsed booking period, from {displayDate(bounds.start)} through{' '}
          {displayDate(bounds.end)}.
        </p>
        <nav>
          <a href={reset}>Show full period</a>
        </nav>
      </main>
    )
  const rows = await sponsoredRows(payload, period, provider.id, guide.id)
  const results = dailyClicks(rows, provider.id, guide.id, period)
  const generated = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Helsinki',
  }).format(now)
  return (
    <main>
      <nav>
        <Link href="/admin/" prefetch={false}>← Back to Payload</Link>
        <span>Private preview · Check before sharing</span>
      </nav>
      <div className="tools">
        <form className="filters" action={reset} method="get">
          <label>
            From
            <input
              type="date"
              name="from"
              min={bounds.start}
              max={bounds.end}
              required
              defaultValue={period.start}
            />
          </label>
          <label>
            Through
            <input
              type="date"
              name="to"
              min={bounds.start}
              max={bounds.end}
              required
              defaultValue={period.end}
            />
          </label>
          <button type="submit">Apply</button>
          {(from || to) && <a href={reset}>Reset</a>}
        </form>
        <Actions
          csv={rows.length ? activityCsv(rows) : ''}
          filename={'expats-fi-sponsor-' + id + '-' + period.start + '-' + period.end + '.csv'}
        />
      </div>
      <article>
        <header>
          <b>expats.fi</b>
          <span>Sponsored listing report</span>
        </header>
        <h1>{provider.name}</h1>
        <p>{guide.title}</p>
        <div className="report-dates">
          <strong>
            {displayDate(period.start)} – {displayDate(period.end)}
          </strong>
          <span>
            Generated {displayDate(today)} at {generated} · Helsinki
          </span>
        </div>
        <div className="totals">
          <div>
            <strong>{results.total}</strong>Recorded clicks
          </div>
          <div>
            <strong>{results.button}</strong>Main button
          </div>
          <div>
            <strong>{results.details}</strong>Service details
          </div>
        </div>
        <h2>Daily activity</h2>
        {results.days.length ? (
          <table aria-label="Clicks by Helsinki date">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Button</th>
                <th scope="col">Details</th>
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              {results.days.map((r) => (
                <tr key={r.day}>
                  <th scope="row">{displayDate(r.day)}</th>
                  <td>{r.button}</td>
                  <td>{r.details}</td>
                  <td>{r.button + r.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No sponsored clicks were recorded for this period.</p>
        )}
        <footer>
          <h2>What these counts mean</h2>
          <p>
            These are clicks on this provider’s sponsored links in the named guide. Counts can include repeat
            clicks and exclude readers who declined analytics. They cannot establish unique visitors,
            enquiries or bookings.
          </p>
          <p>
            Dates use Helsinki time. Only days with recorded clicks appear. The figures do not confirm how
            long a listing was visible.
          </p>
          {period.end === today && <p>The final day is still in progress.</p>}
        </footer>
      </article>
    </main>
  )
}
