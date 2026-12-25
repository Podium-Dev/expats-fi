import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

// Payload reads the full current article model even when a migration touches one link.
// Install the new columns before the first article read on existing databases.
export async function up({ db }: MigrateUpArgs) {
  // Early local copies created both schema and content in the 133000 migration.
  const existing = await db.execute(
    sql`SELECT 1 FROM payload_migrations WHERE name='20261225_133000_editable_arrival_guides'`,
  )
  if (existing.rows.length) return
  await db.execute(sql`
CREATE TYPE "public"."enum_guide_providers_placement" AS ENUM('editorial', 'sponsored');
CREATE TYPE "public"."enum_guide_providers_status" AS ENUM('draft', 'published');
CREATE TYPE "public"."enum__guide_providers_v_version_placement" AS ENUM('editorial', 'sponsored');
CREATE TYPE "public"."enum__guide_providers_v_version_status" AS ENUM('draft', 'published');
CREATE TABLE "articles_arrival_words" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "finnish" varchar,
  "english" varchar
);

CREATE TABLE "articles_arrival_questions" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "question" varchar,
  "answer" jsonb
);

CREATE TABLE "articles_arrival_links" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "label" varchar,
  "href" varchar
);

CREATE TABLE "_articles_v_version_arrival_words" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "finnish" varchar,
  "english" varchar,
  "_uuid" varchar
);

CREATE TABLE "_articles_v_version_arrival_questions" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "question" varchar,
  "answer" jsonb,
  "_uuid" varchar
);

CREATE TABLE "_articles_v_version_arrival_links" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "label" varchar,
  "href" varchar,
  "_uuid" varchar
);

CREATE TABLE "guide_providers" (
  "id" serial PRIMARY KEY NOT NULL,
  "guide_id" integer,
  "name" varchar,
  "focus" varchar,
  "description" varchar,
  "ask" varchar,
  "url" varchar,
  "button_label" varchar,
  "details_url" varchar,
  "placement" "enum_guide_providers_placement" DEFAULT 'editorial',
  "starts_on" varchar,
  "ends_on" varchar,
  "position" numeric DEFAULT 10,
  "paused" boolean DEFAULT false,
  "internal_notes" varchar,
  "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "_status" "enum_guide_providers_status" DEFAULT 'draft'
);

CREATE TABLE "_guide_providers_v" (
  "id" serial PRIMARY KEY NOT NULL,
  "parent_id" integer,
  "version_guide_id" integer,
  "version_name" varchar,
  "version_focus" varchar,
  "version_description" varchar,
  "version_ask" varchar,
  "version_url" varchar,
  "version_button_label" varchar,
  "version_details_url" varchar,
  "version_placement" "enum__guide_providers_v_version_placement" DEFAULT 'editorial',
  "version_starts_on" varchar,
  "version_ends_on" varchar,
  "version_position" numeric DEFAULT 10,
  "version_paused" boolean DEFAULT false,
  "version_internal_notes" varchar,
  "version_updated_at" timestamp(3) with time zone,
  "version_created_at" timestamp(3) with time zone,
  "version__status" "enum__guide_providers_v_version_status" DEFAULT 'draft',
  "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "latest" boolean
);

ALTER TABLE "articles" ADD COLUMN "arrival_hero_id" integer;
ALTER TABLE "articles" ADD COLUMN "arrival_glossary_label" varchar;
ALTER TABLE "articles" ADD COLUMN "arrival_glossary_title" varchar;
ALTER TABLE "articles" ADD COLUMN "arrival_providers_title" varchar;
ALTER TABLE "articles" ADD COLUMN "arrival_providers_intro" varchar;
ALTER TABLE "articles" ADD COLUMN "arrival_checked_at" timestamp(3) with time zone;
ALTER TABLE "articles" ADD COLUMN "arrival_calculator_title" varchar;
ALTER TABLE "articles" ADD COLUMN "arrival_request_title" varchar;
ALTER TABLE "articles" ADD COLUMN "arrival_request_text" varchar;
ALTER TABLE "articles" ADD COLUMN "arrival_checks_title" varchar;
ALTER TABLE "articles" ADD COLUMN "arrival_next_title" varchar;
ALTER TABLE "_articles_v" ADD COLUMN "version_arrival_hero_id" integer;
ALTER TABLE "_articles_v" ADD COLUMN "version_arrival_glossary_label" varchar;
ALTER TABLE "_articles_v" ADD COLUMN "version_arrival_glossary_title" varchar;
ALTER TABLE "_articles_v" ADD COLUMN "version_arrival_providers_title" varchar;
ALTER TABLE "_articles_v" ADD COLUMN "version_arrival_providers_intro" varchar;
ALTER TABLE "_articles_v" ADD COLUMN "version_arrival_checked_at" timestamp(3) with time zone;
ALTER TABLE "_articles_v" ADD COLUMN "version_arrival_calculator_title" varchar;
ALTER TABLE "_articles_v" ADD COLUMN "version_arrival_request_title" varchar;
ALTER TABLE "_articles_v" ADD COLUMN "version_arrival_request_text" varchar;
ALTER TABLE "_articles_v" ADD COLUMN "version_arrival_checks_title" varchar;
ALTER TABLE "_articles_v" ADD COLUMN "version_arrival_next_title" varchar;
ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "guide_providers_id" integer;
ALTER TABLE "articles_arrival_words" ADD CONSTRAINT "articles_arrival_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "articles_arrival_questions" ADD CONSTRAINT "articles_arrival_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "articles_arrival_links" ADD CONSTRAINT "articles_arrival_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "_articles_v_version_arrival_words" ADD CONSTRAINT "_articles_v_version_arrival_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "_articles_v_version_arrival_questions" ADD CONSTRAINT "_articles_v_version_arrival_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "_articles_v_version_arrival_links" ADD CONSTRAINT "_articles_v_version_arrival_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "guide_providers" ADD CONSTRAINT "guide_providers_guide_id_articles_id_fk" FOREIGN KEY ("guide_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "_guide_providers_v" ADD CONSTRAINT "_guide_providers_v_parent_id_guide_providers_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."guide_providers"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "_guide_providers_v" ADD CONSTRAINT "_guide_providers_v_version_guide_id_articles_id_fk" FOREIGN KEY ("version_guide_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
CREATE INDEX "articles_arrival_words_order_idx" ON "articles_arrival_words" USING btree ("_order");
CREATE INDEX "articles_arrival_words_parent_id_idx" ON "articles_arrival_words" USING btree ("_parent_id");
CREATE INDEX "articles_arrival_questions_order_idx" ON "articles_arrival_questions" USING btree ("_order");
CREATE INDEX "articles_arrival_questions_parent_id_idx" ON "articles_arrival_questions" USING btree ("_parent_id");
CREATE INDEX "articles_arrival_links_order_idx" ON "articles_arrival_links" USING btree ("_order");
CREATE INDEX "articles_arrival_links_parent_id_idx" ON "articles_arrival_links" USING btree ("_parent_id");
CREATE INDEX "_articles_v_version_arrival_words_order_idx" ON "_articles_v_version_arrival_words" USING btree ("_order");
CREATE INDEX "_articles_v_version_arrival_words_parent_id_idx" ON "_articles_v_version_arrival_words" USING btree ("_parent_id");
CREATE INDEX "_articles_v_version_arrival_questions_order_idx" ON "_articles_v_version_arrival_questions" USING btree ("_order");
CREATE INDEX "_articles_v_version_arrival_questions_parent_id_idx" ON "_articles_v_version_arrival_questions" USING btree ("_parent_id");
CREATE INDEX "_articles_v_version_arrival_links_order_idx" ON "_articles_v_version_arrival_links" USING btree ("_order");
CREATE INDEX "_articles_v_version_arrival_links_parent_id_idx" ON "_articles_v_version_arrival_links" USING btree ("_parent_id");
CREATE INDEX "guide_providers_guide_idx" ON "guide_providers" USING btree ("guide_id");
CREATE INDEX "guide_providers_updated_at_idx" ON "guide_providers" USING btree ("updated_at");
CREATE INDEX "guide_providers_created_at_idx" ON "guide_providers" USING btree ("created_at");
CREATE INDEX "guide_providers__status_idx" ON "guide_providers" USING btree ("_status");
CREATE INDEX "_guide_providers_v_parent_idx" ON "_guide_providers_v" USING btree ("parent_id");
CREATE INDEX "_guide_providers_v_version_version_guide_idx" ON "_guide_providers_v" USING btree ("version_guide_id");
CREATE INDEX "_guide_providers_v_version_version_updated_at_idx" ON "_guide_providers_v" USING btree ("version_updated_at");
CREATE INDEX "_guide_providers_v_version_version_created_at_idx" ON "_guide_providers_v" USING btree ("version_created_at");
CREATE INDEX "_guide_providers_v_version_version__status_idx" ON "_guide_providers_v" USING btree ("version__status");
CREATE INDEX "_guide_providers_v_created_at_idx" ON "_guide_providers_v" USING btree ("created_at");
CREATE INDEX "_guide_providers_v_updated_at_idx" ON "_guide_providers_v" USING btree ("updated_at");
CREATE INDEX "_guide_providers_v_latest_idx" ON "_guide_providers_v" USING btree ("latest");
ALTER TABLE "articles" ADD CONSTRAINT "articles_arrival_hero_id_media_id_fk" FOREIGN KEY ("arrival_hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_arrival_hero_id_media_id_fk" FOREIGN KEY ("version_arrival_hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_guide_providers_fk" FOREIGN KEY ("guide_providers_id") REFERENCES "public"."guide_providers"("id") ON DELETE cascade ON UPDATE no action;
CREATE INDEX "articles_arrival_arrival_hero_idx" ON "articles" USING btree ("arrival_hero_id");
CREATE INDEX "_articles_v_version_arrival_version_arrival_hero_idx" ON "_articles_v" USING btree ("version_arrival_hero_id");
CREATE INDEX "payload_locked_documents_rels_guide_providers_id_idx" ON "payload_locked_documents_rels" USING btree ("guide_providers_id");
 `)
}

export async function down(_args: MigrateDownArgs) {
  throw new Error('Restore the backup to roll back the comparison tables.')
}
