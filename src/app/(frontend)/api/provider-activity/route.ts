import config from '@payload-config'
import { sql } from '@payloadcms/db-postgres'
import { getPayload } from 'payload'
import { canManageContent } from '@/lib/admin-access'
import { isSameOrigin } from '@/lib/request-origin'
import { helsinkiDateKey } from '@/lib/events'
import { activeListings } from '@/lib/guide-listings'
import { activityCsv, parseProviderClick } from '@/lib/provider-activity'
import { readProviderReport } from '@/lib/provider-report'

export const dynamic = 'force-dynamic'
const privateHeaders = { 'Cache-Control': 'private, no-store' }

export async function GET(request: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: request.headers })
  if (!canManageContent(user)) return new Response(null, { status: 403, headers: privateHeaders })
  const { rows, start, today } = await readProviderReport(payload, 90)
  return new Response(activityCsv(rows), {
    headers: {
      ...privateHeaders,
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition':
        'attachment; filename="expats-fi-provider-clicks-' + start + '-' + today + '.csv"',
    },
  })
}

export async function POST(request: Request) {
  if (!request.headers.get('origin') || !isSameOrigin(request)) return new Response(null, { status: 403 })
  if (
    !request.headers.get('content-type')?.startsWith('application/json') ||
    Number(request.headers.get('content-length')) > 512
  )
    return new Response(null, { status: 400 })
  const data = parseProviderClick(await request.json().catch(() => null))
  if (!data) return new Response(null, { status: 400 })
  const payload = await getPayload({ config })
  const now = new Date()
  const day = helsinkiDateKey(now)
  const { docs } = await payload.find({
    collection: 'guide-providers',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    draft: false,
    select: { internalNotes: false },
    where: { and: [{ id: { equals: data.providerId } }, { _status: { equals: 'published' } }] },
  })
  const [row] = activeListings(docs, now)
  // Stale pages and unavailable providers get the same response as a recorded click.
  if (row && row.placement === data.placement && (data.action === 'button' || row.detailsUrl)) {
    await payload.db.drizzle.execute(sql`
   INSERT INTO provider_activity (day,provider_id,guide_id,placement,action,clicks)
   SELECT ${day}::date,p.id,p.guide_id,p.placement::text,${data.action},1
   FROM guide_providers p JOIN articles g ON p.guide_id=g.id
   WHERE p.id=${row.id} AND g.slug=${data.guide} AND g._status='published'
     AND p._status='published' AND p.updated_at=${row.updatedAt}::timestamptz AND p.paused IS NOT TRUE
   ON CONFLICT (day,provider_id,guide_id,placement,action)
   DO UPDATE SET clicks=provider_activity.clicks+1
  `)
  }
  return new Response(null, { status: 204 })
}
