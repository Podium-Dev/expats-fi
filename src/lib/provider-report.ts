import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'
import { reportingDays, type ActivityRow } from './provider-activity'
import type { SponsorWindow } from './sponsor-report'

// Used only after a Payload editor check in the dashboard or CSV handler.
export async function readProviderReport(payload: Payload, days: 30 | 90, now = new Date()) {
  const { start, today } = reportingDays(days, now)
  return { rows: await dailyRows(payload, { start, end: today }), start, today }
}

export function sponsoredRows(payload: Payload, period: SponsorWindow, providerId: number, guideId: number) {
  return dailyRows(payload, period, { providerId, guideId })
}

async function dailyRows(
  payload: Payload,
  { start, end }: SponsorWindow,
  booking?: { providerId: number; guideId: number },
) {
  const filter = booking
    ? sql` AND a.placement='sponsored' AND a.provider_id=${booking.providerId} AND a.guide_id=${booking.guideId}`
    : sql``
  const result = await payload.db.drizzle.execute(sql`
   SELECT to_char(a.day, 'YYYY-MM-DD') as day, p.name, g.title,
     a.provider_id as "providerId",a.guide_id as "guideId",a.placement,a.action,a.clicks
   FROM provider_activity a
   JOIN guide_providers p ON p.id=a.provider_id
   JOIN articles g ON g.id=a.guide_id
   WHERE a.day between ${start}::date and ${end}::date ${filter}
   ORDER BY a.day DESC,g.title,p.name,a.placement,a.action
 `)
  return result.rows as ActivityRow[]
}
