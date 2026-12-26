import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { employeeTax } from '../data/working-in-finland'
import { contractGuide } from '../data/working-in-finland'
import { wagesGuide } from '../data/working-in-finland'
import { workDispute } from '../data/working-in-finland'
import { unemploymentGuide } from '../data/working-in-finland'
import { unionGuide } from '../data/working-in-finland'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(
    args,
    [employeeTax, contractGuide, wagesGuide, workDispute, unemploymentGuide, unionGuide],
    '2026-12-26T12:30:00.000Z',
    {
      protectLinks: true,
    },
  )
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
