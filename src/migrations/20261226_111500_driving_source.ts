import { sql, type MigrateUpArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`
    UPDATE news_stories
    SET sources = jsonb_set(sources, '{1}', jsonb_build_object(
      'name', 'Traficom guide to obtaining a passenger car licence',
      'url', 'https://www.traficom.fi/en/drivers-and-vehicles/driving-licenses/obtaining-driving-licence-passenger-car'
    )), updated_at = now()
    WHERE slug = 'finland-driving-licence-rules-october-2026'
      AND status = 'published'
      AND sources->1 = '{"url":"https://ajokortti-info.fi/en","name":"Ajokortti-info: official driving licence information"}'::jsonb
  `)
}

export async function down() {
  // Retain the current Traficom reference when reverting the application.
}
