import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { registrationGuide } from '../data/settling-in-finland'
import { addressGuide } from '../data/settling-in-finland'
import { workPermitGuide } from '../data/settling-in-finland'
import { kelaGuide } from '../data/settling-in-finland'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(
    args,
    [registrationGuide, addressGuide, workPermitGuide, kelaGuide],
    '2026-12-26T12:54:00.000Z',
    {
      protectLinks: true,
    },
  )
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
