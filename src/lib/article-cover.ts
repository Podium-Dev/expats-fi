import type { Article } from '@/payload-types'
import { articleImages, type ArticleImage } from './article-images'
import { guideKind } from './guide-listings'

export function coverFor(article: Article): ArticleImage | undefined {
  const hero = guideKind(article.slug) && article.arrival?.hero
  return hero && typeof hero === 'object' && hero.url
    ? { src: hero.url, alt: hero.alt }
    : articleImages[article.slug]
}
