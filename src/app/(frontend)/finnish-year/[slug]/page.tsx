import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { celebrationHref, celebrationImage, celebrations, finnishYearCards, finnishYearReviewed } from '@/data/finnish-year'
import { breadcrumbJsonLd, socialMetadata } from '@/lib/seo'
import '../finnish-year.css'

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return celebrations.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = celebrations.find((card) => card.slug === slug)
  return item ? socialMetadata({ title: `${item.name}: ${item.english} in Finland`, description: item.summary, path: celebrationHref(slug), image: celebrationImage(slug) }) : {}
}

export default async function CelebrationPage({ params }: Props) {
  const { slug } = await params
  const item = celebrations.find((card) => card.slug === slug)
  if (!item) notFound()
  return <main id="main" className="finnish-year-page"><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'The Finnish Year', path: '/finnish-year/' }, { name: item.name, path: celebrationHref(slug) }])} /><div className="shell fy-article"><Link className="fy-back" href="/finnish-year/">← The Finnish Year</Link><header><p className="eyebrow">The Finnish Year · {item.date}</p><h1>{item.name}<span>{item.english} in Finland</span></h1><p className="fy-article__intro">{item.summary}</p><p className="fy-status">{item.status}</p></header><div className="fy-article__image"><Image src={celebrationImage(slug)} alt={item.alt} fill priority sizes="(max-width: 900px) 100vw, 900px" /></div><div className="fy-article__body">{item.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}<section className="fy-links"><h2>Keep exploring</h2><Link href="/events/">Upcoming events in Helsinki →</Link><Link href="/eats/finland-on-a-plate/finnish-food-calendar/">The Finnish food calendar →</Link>{slug === 'itsenaisyyspaiva' || slug === 'uusivuosi' ? <Link href="/joulu/">Our December celebrations guide →</Link> : null}{slug === 'juhannus' ? <Link href="/explore/walks-and-hikes/">Beautiful walks and hikes near Helsinki →</Link> : null}{slug === 'runebergin-paiva' ? <Link href="/explore/day-trips/">Day trips from Helsinki →</Link> : null}</section><section className="fy-sources"><h2>Sources and further reading</h2><ul>{item.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}</ul><p>Reviewed {finnishYearReviewed}. Header image is illustrative.</p></section></div><nav className="fy-related" aria-label="Other Finnish celebrations"><h2>More of the Finnish year</h2><div>{finnishYearCards.filter((card) => card.slug !== slug).map((card) => <Link href={celebrationHref(card.slug)} key={card.slug}><strong>{card.name}</strong><span>{card.english}</span></Link>)}</div></nav></div></main>
}
