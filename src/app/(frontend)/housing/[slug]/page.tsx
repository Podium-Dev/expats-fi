import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { EditorialGuideDetail } from '@/components/EditorialGuideDetail'
import { getHousingGuide, housingGuides, housingReviewDate, rentalSearchSlug } from '@/data/housing'
import { socialMetadata } from '@/lib/seo'

const guideImages: Record<string, { src: string; position: string }> = {
  'finding-a-rental-home-in-finland': { src: '/images/heroes/housing-rental-search.jpg', position: 'center 50%' },
  'lease-deposit-and-moving-in': { src: '/images/heroes/housing-lease-keys.avif', position: 'center 50%' },
  'setting-up-and-running-your-home': { src: '/images/heroes/housing-running-home.jpg', position: 'center 50%' },
  'repairs-rent-trouble-and-moving-out': { src: '/images/heroes/housing-repairs.jpg', position: 'center 48%' },
}

export function generateStaticParams() {
  return housingGuides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const guide = getHousingGuide(slug)
  if (!guide) return {}
  return socialMetadata({
    title: guide.title,
    description: guide.summary,
    path: `/housing/${guide.slug}/`,
    image: guideImages[guide.slug]?.src || '/images/heroes/housing-helsinki-apartments.webp',
  })
}

export default async function HousingGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = getHousingGuide(slug)
  if (!guide) notFound()
  return (
    <EditorialGuideDetail
      guide={guide}
      guides={housingGuides}
      hubHref="/housing/"
      hubLabel="The Housing hub"
      relatedHeading="More help with your home"
      reviewedAt={housingReviewDate(slug)}
      heroImage={guideImages[guide.slug]}
      beforeIntro={slug === rentalSearchSlug ? (
        <p>
          <a className="text-link" href="https://www.vuokraovi.com/en">Vuokraovi (English)</a> ·{' '}
          <a className="text-link" href="https://asunnot.oikotie.fi/vuokra-asunnot">Oikotie (Finnish)</a> ·{' '}
          <Link className="text-link" href="/start-here/moving-to-finland-cost-calculator/#calculator">Budget for rent and deposit</Link>
          {' · '}<Link className="text-link" href="/resources/guide-housing-furnished-apartments-in-finland/">Compare temporary furnished stays in Helsinki →</Link>
        </p>
      ) : slug === 'lease-deposit-and-moving-in' || slug === 'repairs-rent-trouble-and-moving-out' ? (
        <p>Moving day coming up? <Link className="text-link" href="/businesses/mik-oy/">Local moves and cleaning in Uusimaa and Lahti</Link> · <Link className="text-link" href="/resources/guide-moving-to-finland-international-movers/">International movers and customs</Link></p>
      ) : undefined}
    />
  )
}
