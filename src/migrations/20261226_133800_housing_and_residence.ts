import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { homeBuy } from '../data/housing-and-residence'
import { mortgage } from '../data/housing-and-residence'
import { housingTax } from '../data/housing-and-residence'
import { rentalInvestment } from '../data/housing-and-residence'
import { estateAgent } from '../data/housing-and-residence'
import { sellerPlan } from '../data/housing-and-residence'
import { householdSupport } from '../data/housing-and-residence'
import { privateVisit } from '../data/housing-and-residence'
import { citizenship } from '../data/housing-and-residence'

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(
    args,
    [
      homeBuy,
      mortgage,
      housingTax,
      rentalInvestment,
      estateAgent,
      sellerPlan,
      householdSupport,
      privateVisit,
      citizenship,
    ],
    '2026-12-26T13:38:00.000Z',
    {
      protectLinks: true,
    },
  )
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
