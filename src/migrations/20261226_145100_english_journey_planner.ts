import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import type { Article } from '../payload-types'

type LinkNode = { type?: string; fields?: { url?: string }; children?: LinkNode[] }

// The old address now redirects to the Finnish homepage even with locale=en.
// Only change the exact destination. Leave all text and any other URL alone.
export function englishPlanner(article: Pick<Article, 'slug' | '_status' | 'content'>) {
  if (article.slug !== 'guide-travel-finland-public-transport' || article._status !== 'published') return
  const content = structuredClone(article.content)
  let changed = false
  function visit(node: LinkNode) {
    if (node.type === 'link' && node.fields?.url === 'https://reittiopas.hsl.fi/?locale=en') {
      node.fields.url = 'https://www.hsl.fi/en'
      changed = true
    }
    node.children?.forEach(visit)
  }
  visit(content.root)
  return changed ? content : undefined
}

export async function up({ payload, req }: MigrateUpArgs) {
  const {
    docs: [article],
  } = await payload.find({
    collection: 'articles',
    where: { slug: { equals: 'guide-travel-finland-public-transport' } },
    draft: true,
    depth: 0,
    limit: 1,
    req,
  })
  if (!article) return
  const content = englishPlanner(article)
  if (content)
    await payload.update({
      collection: 'articles',
      id: article.id,
      req,
      draft: false,
      data: { content, _status: 'published' },
    })
}

export async function down() {
  // Restore individual versions in Payload if a link needs to be reverted.
}
