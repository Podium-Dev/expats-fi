import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { vatReceipt } from '../data/shopping-in-finland'
import { loyaltyCards } from '../data/shopping-in-finland'
import { retailers } from '../data/shopping-in-finland'
import { shopDeals } from '../data/shopping-in-finland'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(
    args,
    [vatReceipt, loyaltyCards, retailers, shopDeals],
    '2026-12-26T13:02:00.000Z',
    {
      protectLinks: true,
    },
  )
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
