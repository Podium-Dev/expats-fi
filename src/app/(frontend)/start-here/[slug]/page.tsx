import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import Link from 'next/link'
import { beforeMoveGuide } from '@/data/before-moving'
import { languageGuide } from '@/data/moving-language'
import { MonthlyBudget, MovingBudget } from '@/components/MovingBudget'
import { livingCostsGuide } from '@/data/living-costs'
import { budgetGuide } from '@/data/moving-budget'
import { EditorialGuideDetail } from '@/components/EditorialGuideDetail'
import { getSettlingGuide, settlingGuides, settlingReviewed } from '@/data/settling'
import { socialMetadata } from '@/lib/seo'

const heroImages: Record<string, string> = {
  [livingCostsGuide.slug]: '/images/heroes/housing-helsinki-apartments.webp',
  [languageGuide.slug]: '/images/heroes/community-language-cafe.jpg',
  [beforeMoveGuide.slug]: '/images/heroes/moving-relocation.webp',
  [budgetGuide.slug]: '/images/heroes/work-money-financial-planning.webp',
  'digital-finland-survival-kit': '/images/heroes/start-here-digital-services.avif',
  'first-90-days-in-finland': '/images/heroes/start-here-helsinki-station.webp',
}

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
    image: heroImages[slug],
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
      beforeIntro={slug === livingCostsGuide.slug ? (
        <>
          <MonthlyBudget />
          <p><Link className="text-link" href="/start-here/moving-to-finland-cost-calculator/#calculator">Check costs before your first payday →</Link></p>
        </>
      ) : slug === budgetGuide.slug ? (
        <>
          <MovingBudget />
          <p>Get figures for the calculator. <Link className="text-link" href="/resources/guide-moving-to-finland-international-movers/">Compare moving quotes</Link> · <Link className="text-link" href="/resources/guide-housing-furnished-apartments-in-finland/">Price your first month in Helsinki</Link></p>
          <p><Link className="text-link" href="/start-here/cost-of-living-in-finland/#calculator">Compare monthly living costs with your take-home pay →</Link></p>
        </>
      ) : slug === beforeMoveGuide.slug ? (
        <p><Link className="text-link" href="/start-here/moving-to-finland-cost-calculator/#calculator">Try the free moving budget calculator →</Link></p>
      ) : slug === languageGuide.slug ? (
        <p>
          <Link className="text-link" href="/resources/guide-employment-finding-work/">Find work</Link> ·{' '}
          <Link className="text-link" href="/family/#moving-with-children">Moving with children</Link> ·{' '}
          <Link className="text-link" href="/learn-finnish/">Learn Finnish</Link>
        </p>
      ) : undefined}
      reviewedAt={settlingReviewed(slug)}
      heroImage={{ src: heroImages[slug], position: slug === 'first-90-days-in-finland' ? 'center 58%' : 'center 52%' }}
    />
  )
}
