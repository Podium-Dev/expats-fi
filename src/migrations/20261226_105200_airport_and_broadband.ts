import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { transportGuide, broadbandGuide } from '../data/airport-and-broadband'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, [transportGuide, broadbandGuide], '2026-12-26T10:50:00.000Z', {
    protectLinks: true,
  })
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
