import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { electricityGuide, studentHousingGuide } from '../data/housing-arrival'
export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, [electricityGuide, studentHousingGuide], '2026-12-25T10:00:00.000Z')
}
export async function down(_args: MigrateDownArgs) {
  /* Earlier content remains available in the article versions. */
}
