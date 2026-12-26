import type { Article } from '../payload-types'
import { absoluteUrl, publisher, siteUrl } from './seo'

type Reference = { href: string; label: string; host: string }
const ownHost = new URL(siteUrl).hostname

// Build the reading list from the same visible, published rich text as the article.
// Omit internal routes, non-web actions and any private document relationships.
export function guideReferences(body: Article['content'], first?: { url: string; label: string }) {
  const links = new Map<string, Reference>()
  function add(raw: unknown, label: string) {
    if (typeof raw !== 'string' || !/^https:\/\//i.test(raw)) return
    try {
      const url = new URL(raw)
      const host = url.hostname.replace(/^www\./, '')
      if (host === ownHost || host.endsWith('.' + ownHost) || url.username || url.password) return
      if (links.has(url.href)) return
      const title = label.trim().replace(/\s+/g, ' ')
      links.set(url.href, {
        href: url.href,
        host,
        label: !title || /^https?:\/\//i.test(title) ? host : title,
      })
    } catch {
      return
    }
  }
  if (first) add(first.url, first.label)
  function visit(value: unknown): string {
    if (!value || typeof value !== 'object') return ''
    const node = value as {
      type?: string
      text?: string
      children?: unknown[]
      fields?: { linkType?: string; url?: unknown }
    }
    if (node.type === 'text' && typeof node.text === 'string') return node.text
    const text = Array.isArray(node.children) ? node.children.map(visit).join('') : ''
    if (node.type === 'link' && node.fields?.linkType === 'custom') add(node.fields.url, text)
    return text
  }
  visit(body.root)
  return Array.from(links.values())
}

export function correctionEmail(slug: string) {
  const path = '/resources/' + encodeURIComponent(slug) + '/'
  const body = [
    absoluteUrl(path),
    '',
    'What needs correcting?',
    '',
    'A source we can check (optional)',
    '',
    'Please leave out private details and documents.',
  ].join('\r\n')
  return (
    'mailto:' + publisher.email + '?subject=Expats.fi%20guide%20correction&body=' + encodeURIComponent(body)
  )
}
