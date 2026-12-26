import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { firstBusiness } from '../data/running-a-business'
import { premises } from '../data/running-a-business'
import { findFunding } from '../data/running-a-business'
import { taxBusiness } from '../data/running-a-business'
import { hiring } from '../data/running-a-business'
import { findAudit } from '../data/running-a-business'
import { eBilling } from '../data/running-a-business'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(
    args,
    [firstBusiness, premises, findFunding, taxBusiness, hiring, findAudit, eBilling],
    '2026-12-26T13:00:00.000Z',
    {
      protectLinks: true,
    },
  )
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
