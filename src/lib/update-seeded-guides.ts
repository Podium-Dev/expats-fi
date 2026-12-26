import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import type { Article } from '../payload-types'
import { originalGuides, type OriginalGuide } from '../data/original-guides'

type Replacement = {
  previous?: OriginalGuide
  slug: string
  originalTitle: string
  title: string
  description: string
  readingMinutes: number
  html: string
}

// Link-only repairs preceded these content changes. Compare the entire original text
// and structure so edited or unpublished pages can be handled manually.
function structure(value: unknown, protectLinks: boolean): unknown {
  if (!value || typeof value !== 'object') return value
  const node = value as Record<string, unknown>
  return [
    node.type,
    node.tag,
    node.text,
    node.format,
    protectLinks ? (node.fields as { url?: string } | undefined)?.url : null,
    Array.isArray(node.children) ? node.children.map((child) => structure(child, protectLinks)) : null,
  ]
}
export function matchesOriginalGuide(
  article: Article,
  originalTitle: string,
  lexical: (html: string) => { root: unknown },
  protectLinks = false,
  original = originalGuides.find((g) => g.slug === article.slug),
) {
  return (
    original?.slug === article.slug &&
    article._status === 'published' &&
    article.title === originalTitle &&
    article.description === original.description &&
    !article.reviewedAt &&
    !article.arrival?.providersTitle &&
    (!protectLinks ||
      (!article.reviewedBy && !article.officialLink && article.readingMinutes === original.readingMinutes)) &&
    JSON.stringify(structure(article.content.root, protectLinks)) ===
      JSON.stringify(structure(lexical(original.html).root, protectLinks))
  )
}

export async function updateSeededGuides(
  { payload, req }: MigrateUpArgs,
  guides: Replacement[],
  reviewedAt: string,
  { protectLinks = false }: { protectLinks?: boolean } = {},
) {
  const editorConfig = await editorConfigFactory.default({ config: payload.config })
  const lexical = (html: string) => convertHTMLToLexical({ editorConfig, html, JSDOM })
  for (const { previous, slug, originalTitle, title, description, readingMinutes, html } of guides) {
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
    if (previous && article?.reviewedAt) continue
    const matches =
      article &&
      (matchesOriginalGuide(article, originalTitle, lexical, protectLinks) ||
        (previous && matchesOriginalGuide(article, originalTitle, lexical, protectLinks, previous)))
    if (!matches) {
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
