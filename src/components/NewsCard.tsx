import { datesInText, displayDate } from '@/lib/display-date'
import Link from 'next/link'
import Image from 'next/image'

import { getNewsImage } from '@/lib/news-images'
import type { NewsSummary } from '@/lib/news-archive'

export function NewsCard({ story, compact = false }: { story: NewsSummary; compact?: boolean }) {
  const image = getNewsImage(story.slug)

  return (
    <article className="news-card" data-compact={compact || undefined}>
      <Link className="news-card__image" href={`/news/${story.slug}/`} aria-label={`Read ${story.title}`}>
        <Image src={image.src} alt={image.alt} width={1600} height={900} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" />
      </Link>
      <div className="news-card__meta"><span>{story.category}</span><time dateTime={story.publishedAt}>{displayDate(story.publishedAt)}</time></div>
      <h2><Link href={`/news/${story.slug}/`}>{datesInText(story.title)}</Link></h2>
      <p>{datesInText(story.standfirst)}</p>
      <div className="news-card__footer"><span>{story.readingMinutes} min read</span><Link href={`/news/${story.slug}/`}>Read the story <span aria-hidden="true">→</span></Link></div>
    </article>
  )
}
