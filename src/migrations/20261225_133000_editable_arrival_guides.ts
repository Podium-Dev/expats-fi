import { type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import { arrivalSeed } from '../data/arrival-guide-seed'

import { matchesOriginalGuide } from '../lib/update-seeded-guides'

export async function up({ payload, req }: MigrateUpArgs) {
  const editorConfig = await editorConfigFactory.default({ config: payload.config })
  const lexical = (html: string) => convertHTMLToLexical({ editorConfig, html, JSDOM })
  for (const seed of arrivalSeed) {
    const {
      docs: [article],
    } = await payload.find({
      collection: 'articles',
      where: { slug: { equals: seed.slug } },
      limit: 1,
      depth: 0,
      draft: true,
      req,
      overrideAccess: true,
    })
    const originalTitle =
      seed.slug === 'guide-moving-to-finland-international-movers'
        ? 'International Movers in Finland: a practical guide'
        : 'Furnished Apartments In Finland in Finland: a practical guide'
    if (!article || !matchesOriginalGuide(article, originalTitle, lexical)) {
      payload.logger.warn('Skipped changed or unavailable guide ' + seed.slug)
      continue
    }
    await payload.update({
      collection: 'articles',
      id: article.id,
      req,
      overrideAccess: true,
      draft: false,
      data: {
        title: seed.title,
        description: seed.description,
        content: lexical(seed.intro),
        arrival: {
          ...seed.arrival,
          questions: seed.questions.map((q) => ({ question: q.question, answer: lexical(q.html) })),
        },
        _status: 'published',
      },
    })
    for (const entry of seed.providers) {
      await payload.create({
        collection: 'guide-providers',
        req,
        overrideAccess: true,
        draft: false,
        data: { ...entry, guide: article.id, placement: 'editorial', paused: false, _status: 'published' },
      })
    }
  }
}

// Keep editorial revisions and commercial records intact on application rollback.
export async function down(_args: MigrateDownArgs) {
  throw new Error('Restore the pre-migration backup to undo this import.')
}
