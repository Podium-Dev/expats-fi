import { displayDate } from '@/lib/display-date'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { jouluGuideImages, jouluGuides, jouluReviewed } from '@/data/joulu'
import { socialMetadata } from '@/lib/seo'
import '../joulu.css'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() { return jouluGuides.map((guide) => ({ slug: guide.slug })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = jouluGuides.find((item) => item.slug === slug)
  if (!guide) return {}
  return socialMetadata({ title: guide.title, description: guide.summary, path: `/joulu/${guide.slug}/`, image: jouluGuideImages[guide.slug].src })
}

export default async function JouluGuidePage({ params }: Props) {
  const { slug } = await params
  const guide = jouluGuides.find((item) => item.slug === slug)
  if (!guide) notFound()
  return <main id="main" className="joulu-page"><div className="shell joulu-article"><Link className="joulu-back" href="/joulu/">← Back to Joulu</Link><header><p className="eyebrow">Joulu · {guide.label}</p><h1>{guide.title}</h1><p>{guide.summary}</p></header><div className="joulu-article__image"><Image src={jouluGuideImages[guide.slug].src} alt={jouluGuideImages[guide.slug].alt} fill priority sizes="(max-width: 680px) 100vw, 850px" /></div><div className="joulu-article__body">{guide.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}<section className="joulu-article__sources"><h2>Sources and further reading</h2><p>Checked {displayDate(jouluReviewed)}. Header image is illustrative.</p><ul>{guide.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}</ul></section></div><section className="joulu-related"><h2>More from Joulu</h2><div className="joulu-guides">{jouluGuides.filter((item) => item.slug !== slug).map((item) => <Link key={item.slug} className="joulu-guide" href={`/joulu/${item.slug}/`}><div className="joulu-guide__copy"><span>{item.label}</span><h3>{item.title}</h3><p>{item.summary}</p></div></Link>)}</div></section></div></main>
}
