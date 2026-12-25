import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { legalGuide, licenceGuide } from '../data/advice-and-licences'
export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, [legalGuide, licenceGuide], '2026-12-25T10:00:00.000Z')
}
export async function down(_args: MigrateDownArgs) {
  /* Earlier content remains available in the article versions. */
}
