import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { leavingGuide, housingWordsGuide } from '../data/leaving-and-housing'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, [leavingGuide, housingWordsGuide], '2026-12-25T15:27:00.000Z')
}
export async function down(_args: MigrateDownArgs) {
  /* Earlier copy remains available through the article versions. */
}
