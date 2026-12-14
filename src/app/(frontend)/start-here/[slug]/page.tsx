import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import Link from 'next/link'
import { beforeMoveGuide, beforeMoveReviewed } from '@/data/before-moving'
import { MovingBudget } from '@/components/MovingBudget'
import { budgetGuide, budgetReviewed } from '@/data/moving-budget'
import { EditorialGuideDetail } from '@/components/EditorialGuideDetail'
import { getSettlingGuide, settlingGuides } from '@/data/settling'
import { socialMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return settlingGuides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const guide = getSettlingGuide(slug)
  if (!guide) return {}
  const title = guide.slug === 'first-90-days-in-finland'
    ? 'First 90 days in Finland: what to do after you arrive'
    : guide.slug === 'digital-finland-survival-kit'
      ? 'Strong identification and online services in Finland'
    : guide.title
  return socialMetadata({
    title: slug === budgetGuide.slug ? 'Moving to Finland costs: budget calculator and examples' : title,
    description: guide.summary,
    path: `/start-here/${guide.slug}/`,
    image: slug === beforeMoveGuide.slug ? '/images/heroes/moving-relocation.webp' : slug === budgetGuide.slug ? '/images/heroes/work-money-financial-planning.webp' : guide.slug === 'digital-finland-survival-kit' ? '/images/heroes/start-here-digital-services.avif' : '/images/heroes/start-here-helsinki-station.webp',
  })
}

export default async function SettlingGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = getSettlingGuide(slug)
  if (!guide) notFound()
  return (
    <EditorialGuideDetail
      guide={guide}
      guides={settlingGuides}
      hubHref="/start-here/"
      hubLabel="The Start Here hub"
      relatedHeading="Keep getting settled"
      beforeIntro={slug === budgetGuide.slug ? <MovingBudget /> : slug === beforeMoveGuide.slug ? (
        <p><Link className="text-link" href="/start-here/moving-to-finland-cost-calculator/#calculator">Try the free moving budget calculator →</Link></p>
      ) : undefined}
      reviewedAt={slug === beforeMoveGuide.slug ? beforeMoveReviewed : slug === budgetGuide.slug ? budgetReviewed : '2026-08-25'}
      heroImage={slug === beforeMoveGuide.slug ? { src: '/images/heroes/moving-relocation.webp' } : slug === budgetGuide.slug ? { src: '/images/heroes/work-money-financial-planning.webp' } : guide.slug === 'first-90-days-in-finland'
        ? { src: '/images/heroes/start-here-helsinki-station.webp', position: 'center 58%' }
        : { src: '/images/heroes/start-here-digital-services.avif', position: 'center 52%' }}
    />
  )
}
