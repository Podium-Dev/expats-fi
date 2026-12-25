import { sql, type MigrateUpArgs } from '@payloadcms/db-postgres'
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`
   UPDATE news_stories SET sources=jsonb_set(sources,'{0,url}',to_jsonb('https://www.hsl.fi/en/tickets-and-fares/hsl-to-study-distance-based-pricing'::text)), updated_at=now()
   WHERE slug='hsl-distance-based-fare-pilot-2026'
    AND sources->0->>'url'='https://www.hsl.fi/en/hsl/news/news/2026/11/hsl-to-study-distance-based-pricing'
 `)
}
export async function down() {
  // Keep the working public source.
}
