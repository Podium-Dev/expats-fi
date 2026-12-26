import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { seasonsGuide } from '../data/seasons'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, [seasonsGuide], '2026-12-26T11:29:00.000Z', {
    protectLinks: true,
  })
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
