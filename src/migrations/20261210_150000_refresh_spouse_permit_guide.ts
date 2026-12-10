import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'

import { spousePermitGuide } from '../data/spouse-permit-guide'

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const { slug, title, description, readingMinutes, html } = spousePermitGuide
  const { docs: [article] } = await payload.find({
    collection: 'articles',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    req,
    where: { slug: { equals: slug } },
  })

  if (!article || article._status !== 'published') {
    throw new Error(`The published spouse permit guide was not found: ${slug}`)
  }

  const editorConfig = await editorConfigFactory.default({ config: payload.config })
  await payload.update({
    collection: 'articles',
    id: article.id,
    data: {
      title,
      description,
      readingMinutes,
      content: convertHTMLToLexical({ editorConfig, html, JSDOM }),
      _status: 'published',
    },
    draft: false,
    overrideAccess: true,
    req,
  })
}

// Keep the corrected advice in place if application code is rolled back.
export async function down(_args: MigrateDownArgs): Promise<void> {}
