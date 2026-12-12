import { getPayload } from 'payload'
import { sql } from '@payloadcms/db-postgres'
import config from '@payload-config'
import { isSameOrigin } from '@/lib/request-origin'

// Anonymous totals only. These are directional engagement metrics, never billing events.
export async function POST(request: Request) {
  if (!request.headers.get('origin') || !isSameOrigin(request)) return new Response(null, { status: 403 })
  const data = await request.json().catch(() => null)
  if (
    typeof data?.slug !== 'string' ||
    !data.slug ||
    data.slug.length > 180 ||
    !['website', 'contact'].includes(data.kind)
  )
    return new Response(null, { status: 400 })
  const payload = await getPayload({ config })
  const column = data.kind === 'website' ? sql`website_clicks` : sql`contact_clicks`
  await payload.db.drizzle.execute(
    sql`UPDATE businesses SET ${column}=COALESCE(${column},0)+1 WHERE slug=${data.slug} AND status='published' AND source_submission_id IS NOT NULL`,
  )
  return new Response(null, { status: 204 })
}
