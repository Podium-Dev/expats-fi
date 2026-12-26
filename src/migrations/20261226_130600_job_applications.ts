import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { jobApplication } from '../data/searching-for-work'
import { recognition } from '../data/searching-for-work'
import { jobMarket } from '../data/searching-for-work'
import { mobility } from '../data/searching-for-work'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(
    args,
    [jobApplication, recognition, jobMarket, mobility],
    '2026-12-26T13:06:00.000Z',
    {
      protectLinks: true,
    },
  )
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
