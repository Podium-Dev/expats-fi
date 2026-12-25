import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import type { Article } from '../payload-types'
import { originalGuides } from '../data/original-guides'

type Replacement = {
  slug: string
  originalTitle: string
  title: string
  description: string
  readingMinutes: number
  html: string
}

// Link-only repairs preceded these content changes. Compare the entire original text
// and structure so edited or unpublished pages can be handled manually.
function structure(value: unknown): unknown {
  if (!value || typeof value !== 'object') return value
  const node = value as Record<string, unknown>
  return [
    node.type,
    node.tag,
    node.text,
    node.format,
    Array.isArray(node.children) ? node.children.map(structure) : null,
  ]
}
export function matchesOriginalGuide(
  article: Article,
  originalTitle: string,
  lexical: (html: string) => { root: unknown },
) {
  const original = originalGuides.find((g) => g.slug === article.slug)
  return (
    !!original &&
    article._status === 'published' &&
    article.title === originalTitle &&
    article.description === original.description &&
    !article.reviewedAt &&
    !article.arrival?.providersTitle &&
    JSON.stringify(structure(article.content.root)) === JSON.stringify(structure(lexical(original.html).root))
  )
}

export async function updateSeededGuides(
  { payload, req }: MigrateUpArgs,
  guides: Replacement[],
  reviewedAt: string,
) {
  const editorConfig = await editorConfigFactory.default({ config: payload.config })
  const lexical = (html: string) => convertHTMLToLexical({ editorConfig, html, JSDOM })
  for (const { slug, originalTitle, title, description, readingMinutes, html } of guides) {
    const {
      docs: [article],
    } = await payload.find({
      collection: 'articles',
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
      draft: true,
      req,
    })
    if (!article || !matchesOriginalGuide(article, originalTitle, lexical)) {
      payload.logger.warn('Skipped changed or unavailable guide ' + slug)
      continue
    }
    await payload.update({
      collection: 'articles',
      id: article.id,
      req,
      draft: false,
      data: { title, description, readingMinutes, reviewedAt, content: lexical(html), _status: 'published' },
    })
  }
}
