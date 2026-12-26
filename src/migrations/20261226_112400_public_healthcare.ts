import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { publicHealthcare } from '../data/public-healthcare'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, [publicHealthcare], '2026-12-26T11:24:00.000Z', {
    protectLinks: true,
  })
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
