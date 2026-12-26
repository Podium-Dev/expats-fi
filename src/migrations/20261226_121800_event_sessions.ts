import { sql, type MigrateUpArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`
    ALTER TABLE "events" ADD COLUMN IF NOT EXISTS "sold_out" boolean DEFAULT false;
    ALTER TABLE "events" ADD COLUMN IF NOT EXISTS "session_dates" varchar;
    ALTER TABLE "events" ADD COLUMN IF NOT EXISTS "programme_links" jsonb;
  `)
}

export async function down() {
  // Retain editors’ schedules and programme links if rolling the application back.
}
