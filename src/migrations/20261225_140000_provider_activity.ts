import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

// One aggregate per Helsinki day, placement and link. No visitor or destination fields.
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`
 CREATE TABLE IF NOT EXISTS "provider_activity" (
   day date NOT NULL,
   provider_id integer NOT NULL REFERENCES guide_providers(id) ON DELETE CASCADE,
   guide_id integer NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
   placement text NOT NULL CHECK (placement IN ('editorial','sponsored')),
   action text NOT NULL CHECK (action IN ('button','details')),
   clicks integer NOT NULL DEFAULT 0 CHECK (clicks >= 0),
   PRIMARY KEY (day,provider_id,guide_id,placement,action)
 );
 `)
}

export async function down(_args: MigrateDownArgs) {
  throw new Error(
    'Preserve historical click counts. Restore the pre-migration backup to remove the reporting table.',
  )
}
