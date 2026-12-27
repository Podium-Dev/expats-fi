import { datesInText } from '@/lib/display-date'
import Link from 'next/link'
import type { Article } from '@/payload-types'
import { articleSeoDescription, articleSeoTitle } from '@/lib/article-journeys'

import { SaveArticleButton } from './SaveArticleButton'

export function ArticleCard({
  article,
  featured = false,
  saved = false,
  showSave = false,
}: {
  article: Article
  featured?: boolean
  saved?: boolean
  showSave?: boolean
}) {
  const title = articleSeoTitle(article.slug, article.title)
  const description = articleSeoDescription(article.slug, article.description)

  return (
    <article className="article-card" data-featured={featured || undefined}>
      <div className="article-card__meta"><span>{article.category}</span><span>{article.readingMinutes} min read</span></div>
      <h3><Link prefetch={false} href={`/resources/${article.slug}/`} data-analytics-event="guide_opened" data-analytics-label={article.slug} data-analytics-position="title">{datesInText(title)}</Link></h3>
      <p>{datesInText(description)}</p>
      <div className="article-card__actions">
        {/* The heading link covers the card. Keep one named tab stop per guide. */}
        <span className="text-link" aria-hidden="true">Read the guide <span>→</span></span>
        {showSave && <SaveArticleButton articleSlug={article.slug} initialSaved={saved} compact />}
      </div>
    </article>
  )
}
