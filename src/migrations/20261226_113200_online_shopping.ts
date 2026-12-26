import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { onlineShopping } from '../data/online-shopping'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, [onlineShopping], '2026-12-26T11:31:00.000Z', {
    protectLinks: true,
  })
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
