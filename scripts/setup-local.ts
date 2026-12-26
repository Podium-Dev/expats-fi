import { config } from 'dotenv'
import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

config({ path: '.env.local' })
const url = process.env.DATABASE_URL || ''
if (!URL.canParse(url)) throw new Error('Provide a local DATABASE_URL.')
const target = new URL(url)
if (
  !['postgres:', 'postgresql:'].includes(target.protocol) ||
  !['localhost', '127.0.0.1', '[::1]'].includes(target.hostname) ||
  !/^\/[a-zA-Z0-9_-]+$/.test(target.pathname) ||
  target.search ||
  target.hash ||
  process.env.NODE_ENV === 'production' ||
  process.env.S3_BUCKET
)
  throw new Error('Local setup requires a loopback PostgreSQL URL without options, using local media.')
if (!process.env.PAYLOAD_SECRET) throw new Error('Set PAYLOAD_SECRET for local development.')

// Keep Payload from pushing a development schema before the initial migration.
process.env.PAYLOAD_MIGRATING = 'true'
const { default: payloadConfig } = await import('../src/payload.config')
const { getPayload } = await import('payload')
const { migrations } = await import('../src/migrations')
const { up: importArrivalGuides } = await import('../src/migrations/20261225_133000_editable_arrival_guides')

const directory = await import('../src/migrations/20260812_120000_add_directory_opt_ins')
const byrne = await import('../src/migrations/20260905_080000_publish_byrne_carpentry')

const lukio = await import('../src/migrations/20260831_070000_publish_english_lukio_and_update_economy')

// Early seed files use the current Payload collections. Build all their tables first,
// then replay content in the original order. Never change the deployed migration order.
const schema = new Set([
  '20260803_075626_initial',
  '20260803_133319_add_embassies',
  '20260803_160742_add_media_prefix',
  '20260803_200449_add_members',
  '20260813_100000_add_admin_content',
  '20260824_170000_add_news_stories',
  '20260827_160000_add_saved_articles',
  '20260827_180000_add_member_account_features',
  '20260827_200000_add_business_moderation',
  '20260827_210000_add_community_board',
  '20260901_060000_harden_community_board',
  '20260901_080000_add_anonymous_community_posts',
  '20261007_120000_add_legal_consents',
  '20261017_203500_add_event_offer_fields',
  '20261212_180000_discovery_fields',
  '20261225_115900_comparison_tables',
  '20261226_121800_event_sessions',
])
const tables = migrations.filter((m) => schema.has(m.name))
const content = migrations.filter((m) => !schema.has(m.name))
const lastTable = tables.at(-1)
const dataOnly = new Map([
  ['20260831_070000_publish_english_lukio_and_update_economy', lukio.publishStories],
  ['20260812_120000_add_directory_opt_ins', directory.importDirectory],
  ['20260905_080000_publish_byrne_carpentry', byrne.importByrne],
  ['20261225_133000_editable_arrival_guides', importArrivalGuides],
])
if (
  tables.length !== schema.size ||
  lastTable?.name !== '20261226_121800_event_sessions' ||
  content.filter((m) => dataOnly.has(m.name)).length !== dataOnly.size
)
  throw new Error('Check the local migration plan.')
async function setup(lastTable: (typeof tables)[number]) {
  const payload = await getPayload({ config: payloadConfig })
  try {
    const { rows } = await payload.db.pool.query(
      "SELECT 1 FROM pg_catalog.pg_class WHERE relnamespace = 'public'::regnamespace AND relkind IN ('r','p','v','m','S','f') LIMIT 1",
    )
    if (rows.length)
      throw new Error('This command requires an empty local database. Existing tables were left alone.')
    // The original guide imports precede the comparison fields. Apply their required
    // checks starting with the comparison import itself in this isolated process.
    const comparison = payload.collections.articles.config.fields.find(
      (f) => 'name' in f && f.name === 'arrival',
    )
    if (!comparison?.admin?.condition) throw new Error('Review the comparison field configuration.')
    const admin = comparison.admin
    const condition = admin.condition
    admin.condition = () => false
    dataOnly.set('20261225_133000_editable_arrival_guides', async (args) => {
      admin.condition = condition
      await importArrivalGuides(args)
    })
    // Apply both halves once. Reuse the official names so subsequent upgrades skip them.
    const plan = [
      ...tables.slice(0, -1),
      {
        ...lastTable,
        up: async (args: MigrateUpArgs) => {
          await lastTable.up(args)
          await directory.createDirectoryFields(args)
          await byrne.createByrneFields(args)
          await lukio.ensureCommunityLocks(args)
        },
      },
      ...content.map((m) => ({ ...m, up: dataOnly.get(m.name) ?? m.up })),
    ]
    // Payload's generic migration API accepts unknown arguments. This app uses PostgreSQL.
    await payload.db.migrate({
      migrations: plan.map(({ name, up, down }) => ({
        name,
        up: (args: unknown) => up(args as MigrateUpArgs),
        down: (args: unknown) => down(args as MigrateDownArgs),
      })),
    })
  } finally {
    await payload.destroy()
  }
}

// Payload keeps a PostgreSQL reconnect listener alive after the pool is destroyed.
// Exit only after the migration and cleanup promises have settled.
try {
  await setup(lastTable)
  console.log('The local Expats.fi database is ready.')
  process.exit(0)
} catch (error) {
  console.error(error instanceof Error ? error.message.replaceAll(url, '[database]') : 'Local setup failed.')
  process.exit(1)
}
