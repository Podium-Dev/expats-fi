import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { borrowingGuide, disputeGuide, insuranceGuide } from '../data/financial-guides'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, [borrowingGuide, disputeGuide, insuranceGuide], '2026-12-26T11:58:00.000Z', {
    protectLinks: true,
  })
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
