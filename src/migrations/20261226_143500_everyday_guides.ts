import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { originalGuides } from '../data/original-guides'
import { updateSeededGuides } from '../lib/update-seeded-guides'
import { everydayTasks, commuting } from '../data/choosing-a-city'
import { campChoices, localFaith, dryHumour, wordplay } from '../data/meeting-people'
import { employmentRoutes, businessRoutes, bankingSteps, shoppingRoutes } from '../data/work-and-money-routes'
import { connections, television } from '../data/connection-options'
import { travelChoices, packageTravel, ferryPorts, earlyFlight, carHire } from '../data/travel-planning'

// In the August templates, the first paragraph and summary of these
// two articles used the same older punctuation. Match the entire variant.
function withEarlierOpening<T extends { slug: string }>(guide: T, before: string, earlier: string) {
  const source = originalGuides.find((g) => g.slug === guide.slug)
  if (!source?.description.includes(before) || !source.html.includes(source.description)) {
    throw new Error('Missing opening for ' + guide.slug)
  }
  const description = source.description.replace(before, earlier)
  return {
    ...guide,
    previous: { ...source, description, html: source.html.replace(source.description, description) },
  }
}

export const everydayGuides = [
  everydayTasks,
  campChoices,
  localFaith,
  commuting,
  dryHumour,
  withEarlierOpening(wordplay, 'grow together, and that', 'grow together—and that'),
  employmentRoutes,
  businessRoutes,
  bankingSteps,
  connections,
  withEarlierOpening(
    television,
    'building, whether cable, terrestrial or satellite, and',
    'building—cable, terrestrial or satellite—and',
  ),
  travelChoices,
  packageTravel,
  ferryPorts,
  earlyFlight,
  carHire,
  shoppingRoutes,
]

export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, everydayGuides, '2026-12-26T14:35:00.000Z', { protectLinks: true })
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
