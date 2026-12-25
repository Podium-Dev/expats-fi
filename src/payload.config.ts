import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'node:path'
import { buildConfig, type CollectionConfig } from 'payload'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

import { GuideProviders } from './collections/GuideProviders'
import { Articles } from './collections/Articles'
import { Businesses } from './collections/Businesses'
import { BusinessSubmissions } from './collections/BusinessSubmissions'
import { CommunityComments } from './collections/CommunityComments'
import { CommunityPosts } from './collections/CommunityPosts'
import { CommunityReports } from './collections/CommunityReports'
import { Embassies } from './collections/Embassies'
import { Events } from './collections/Events'
import { LearningPaths } from './collections/LearningPaths'
import { LearningResources } from './collections/LearningResources'
import { Media } from './collections/Media'
import { Members } from './collections/Members'
import { NewsStories } from './collections/NewsStories'
import { PracticeGroups } from './collections/PracticeGroups'
import { Users } from './collections/Users'
import { YkiResources } from './collections/YkiResources'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

// Payload's date picker has its own format independent of the admin list view.
function withDateDisplay(collection: CollectionConfig): CollectionConfig {
  return {
    ...collection,
    fields: collection.fields.map((field) => {
      if (field.type !== 'date') return field
      const date = field.admin?.date
      const displayFormat = date?.pickerAppearance === 'dayAndTime' ? 'dd-MM-yyyy HH:mm' : 'dd-MM-yyyy'
      return { ...field, admin: { ...field.admin, date: { ...date, displayFormat } } }
    }),
  }
}

export default buildConfig({
  admin: {
    dateFormat: 'dd-MM-yyyy HH:mm',
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    components: {
      beforeDashboard: [{ path: './admin/components/ContentOverview.tsx', exportName: 'default' }],
      beforeLogin: [{ path: './admin/components/AdminGoogleLogin.tsx', exportName: 'default' }],
    },
    meta: {
      titleSuffix: ' | Expats.fi',
    },
  },
  collections: [Users, Members, Articles, GuideProviders, NewsStories, Businesses, BusinessSubmissions, CommunityPosts, CommunityComments, CommunityReports, Embassies, Events, LearningPaths, LearningResources, Media, PracticeGroups, YkiResources].map(withDateDisplay),
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'local-development-secret-change-me',
  serverURL,
  cors: [serverURL],
  csrf: [serverURL],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [
    s3Storage({
      enabled: Boolean(process.env.S3_BUCKET),
      collections: {
        media: { prefix: 'media' },
      },
      bucket: process.env.S3_BUCKET || '',
      config: {
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
        endpoint: process.env.S3_ENDPOINT,
        forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
        region: process.env.S3_REGION || 'auto',
      },
    }),
  ],
})
