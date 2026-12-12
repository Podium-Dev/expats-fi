import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "articles" ADD COLUMN IF NOT EXISTS "reviewed_at" timestamp(3) with time zone;
    ALTER TABLE "articles" ADD COLUMN IF NOT EXISTS "reviewed_by" varchar;
    ALTER TABLE "articles" ADD COLUMN IF NOT EXISTS "official_link" varchar;
    ALTER TABLE "businesses" ADD COLUMN IF NOT EXISTS "languages" varchar;
    ALTER TABLE "businesses" ADD COLUMN IF NOT EXISTS "opening_hours" varchar;
    ALTER TABLE "businesses" ADD COLUMN IF NOT EXISTS "sponsored" boolean DEFAULT false;
    ALTER TABLE "members" ADD COLUMN IF NOT EXISTS "public_intro" varchar;
    ALTER TABLE "members" ADD COLUMN IF NOT EXISTS "friday_digest" boolean DEFAULT false;
    ALTER TABLE "_articles_v" ADD COLUMN IF NOT EXISTS "version_reviewed_at" timestamp(3) with time zone;
    ALTER TABLE "_articles_v" ADD COLUMN IF NOT EXISTS "version_reviewed_by" varchar;
    ALTER TABLE "_articles_v" ADD COLUMN IF NOT EXISTS "version_official_link" varchar;
    ALTER TABLE "businesses" ADD COLUMN IF NOT EXISTS "contact_clicks" numeric DEFAULT 0;
    ALTER TABLE "businesses" ADD COLUMN IF NOT EXISTS "website_clicks" numeric DEFAULT 0;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "articles" DROP COLUMN IF EXISTS "reviewed_at";
    ALTER TABLE "articles" DROP COLUMN IF EXISTS "reviewed_by";
    ALTER TABLE "articles" DROP COLUMN IF EXISTS "official_link";
    ALTER TABLE "businesses" DROP COLUMN IF EXISTS "languages";
    ALTER TABLE "businesses" DROP COLUMN IF EXISTS "opening_hours";
    ALTER TABLE "businesses" DROP COLUMN IF EXISTS "sponsored";
    ALTER TABLE "members" DROP COLUMN IF EXISTS "public_intro";
    ALTER TABLE "members" DROP COLUMN IF EXISTS "friday_digest";
    ALTER TABLE "_articles_v" DROP COLUMN IF EXISTS "version_reviewed_at";
    ALTER TABLE "_articles_v" DROP COLUMN IF EXISTS "version_reviewed_by";
    ALTER TABLE "_articles_v" DROP COLUMN IF EXISTS "version_official_link";
    ALTER TABLE "businesses" DROP COLUMN IF EXISTS "contact_clicks";
    ALTER TABLE "businesses" DROP COLUMN IF EXISTS "website_clicks";
  `)
}
