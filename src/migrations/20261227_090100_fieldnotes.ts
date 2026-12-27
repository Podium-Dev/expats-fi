import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { publishEdition } from '../lib/publish-edition'
import articles from '../data/editions/fieldnotes.json'

export async function up(args: MigrateUpArgs) {
  await publishEdition(args, articles, '2026-12-27T09:01:00.000Z')
}

export async function down() {
  // Retain editorial changes. Restore individual versions in Payload if necessary.
}
