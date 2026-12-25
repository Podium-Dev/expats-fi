import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { importGuide, storageGuide } from '../data/removals-planning'
export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, [importGuide, storageGuide], '2026-12-25T10:00:00.000Z')
}
export async function down(_args: MigrateDownArgs) {
  /* Earlier content remains available in the article versions. */
}
