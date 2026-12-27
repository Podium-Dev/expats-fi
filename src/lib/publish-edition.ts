import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import { createHash } from 'node:crypto'
import type { Article } from '../payload-types'
import { retiredArticleDestination } from './article-lifecycle'

type Entry = {
  slug: string
  title: string
  description: string
  category: string
  html: string
  minutes: number
  previous?: string
  previousVariant?: string
  beforeHeading?: string
}

// Ignore generated Lexical row IDs and object key ordering. Text, links, formatting,
// metadata and publication state all matter when matching an editorial snapshot.
export function editorialVersion(article: Article) {
  function stable(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(stable)
    if (!value || typeof value !== 'object') return value
    const node = value as Record<string, unknown>
    return Object.fromEntries(
      Object.keys(node)
        .sort()
        .filter((k) => k !== 'id')
        .map((k) => [k, stable(node[k])]),
    )
  }
  const { title, description, category, content, readingMinutes, reviewedAt, reviewedBy, officialLink } =
    article
  return createHash('sha256')
    .update(
      JSON.stringify(
        stable({
          title,
          description,
          category,
          content,
          readingMinutes,
          reviewedAt,
          reviewedBy,
          officialLink,
        }),
      ),
    )
    .digest('hex')
}

export async function publishEdition({ payload, req }: MigrateUpArgs, entries: Entry[], date: string) {
  const editorConfig = await editorConfigFactory.default({ config: payload.config })
  for (const entry of entries) {
    const { slug, title, description, minutes, previous, beforeHeading } = entry
    if (retiredArticleDestination(slug)) throw new Error('Retired route ' + slug)
    const {
      docs: [old],
    } = await payload.find({
      collection: 'articles',
      where: { slug: { equals: slug } },
      depth: 0,
      limit: 1,
      draft: true,
      req,
    })
    if (
      previous
        ? !old ||
          old._status !== 'published' ||
          old.arrival?.providersTitle ||
          ![previous, entry.previousVariant].includes(editorialVersion(old))
        : Boolean(old)
    ) {
      payload.logger.warn('Protected existing, missing or edited article ' + slug)
      continue
    }
    const content = convertHTMLToLexical({ editorConfig, html: entry.html, JSDOM })
    if (previous && old && beforeHeading) {
      const nodes = old.content.root.children
      const position =
        beforeHeading === 'end'
          ? nodes.length
          : nodes.findIndex(
              (node) =>
                node.type === 'heading' &&
                Array.isArray(node.children) &&
                node.children.map((t: { text?: string }) => t.text).join('') === beforeHeading,
            )
      if (position < 0) throw new Error('Missing section in ' + slug)
      content.root.children = [
        ...nodes.slice(0, position),
        ...content.root.children,
        ...nodes.slice(position),
      ]
    }
    const data = {
      title,
      description,
      readingMinutes: minutes,
      content,
      reviewedAt: date,
      _status: 'published' as const,
    }
    if (old) {
      await payload.update({ collection: 'articles', id: old.id, req, draft: false, data })
    } else {
      await payload.create({
        collection: 'articles',
        req,
        draft: false,
        data: {
          ...data,
          slug,
          category: entry.category as Article['category'],
          publishedAt: date,
          featured: false,
        },
      })
    }
  }
}
