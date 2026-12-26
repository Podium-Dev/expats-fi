import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { bookkeepingGuide } from '../data/bookkeeping'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, [bookkeepingGuide], '2026-12-26T11:35:00.000Z', {
    protectLinks: true,
  })
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
