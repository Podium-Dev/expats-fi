import { updateSeededGuides } from '../lib/update-seeded-guides'
import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { bankGuide } from '../data/first-bank-account'
import { phoneGuide } from '../data/first-phone-plan'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, [bankGuide, phoneGuide], '2026-12-25T10:00:00.000Z')
}
export async function down(_args: MigrateDownArgs) {
  /* Earlier copy remains in Payload versions. */
}
