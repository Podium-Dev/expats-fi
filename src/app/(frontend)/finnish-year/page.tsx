import { datesInText, displayDate } from '@/lib/display-date'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { HubStructuredData } from '@/components/HubStructuredData'
import { celebrationHref, celebrationImage, finnishYearCards, finnishYearImage, finnishYearReviewed } from '@/data/finnish-year'
import { jouluImage } from '@/data/joulu'
import { socialMetadata } from '@/lib/seo'
import './finnish-year.css'

const description = 'A friendly guide to Finnish celebrations, traditions and special days: Joulu, Vappu, Juhannus, Easter, Independence Day, New Year and more.'
export const metadata: Metadata = socialMetadata({ title: 'The Finnish Year: celebrations, traditions and public holidays in Finland', description, path: '/finnish-year/', image: finnishYearImage })
export const dynamic = 'force-dynamic'

export default function FinnishYearPage() {
  const month = Number(new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Helsinki' }).slice(5, 7))
  const featuredSlug = ['uusivuosi', 'runebergin-paiva', 'paasiainen', 'vappu', 'vappu', 'juhannus', 'juhannus', 'juhannus', 'pyhainpaiva', 'pyhainpaiva', 'pyhainpaiva', 'joulu'][month - 1]
  const featured = finnishYearCards.find((card) => card.slug === featuredSlug) ?? finnishYearCards[8]
  return (
    <main id="main" className="finnish-year-page">
      <HubStructuredData name="The Finnish Year" description={description} path="/finnish-year/" items={finnishYearCards.map((card) => ({ name: `${card.name}: ${card.english}`, path: celebrationHref(card.slug) }))} />
      <header className="shell fy-hero">
        <div className="fy-hero__copy"><p className="eyebrow">Live in Finland · Culture & traditions</p><h1>The Finnish <em>Year.</em></h1><p className="fy-subtitle">Celebrations, traditions and special days in Finland.</p><p>From the first Runeberg cake of the year to a lakeside Juhannus and the warmth of Joulu, there is a little something to look forward to in every season. Get to know the days that mean something here, and find your own way of enjoying them.</p><Link className="fy-button" href="/finnish-year/public-holidays-2027/">Public holidays in 2027 <span aria-hidden="true">→</span></Link></div>
        <div className="fy-hero__image"><Image src={finnishYearImage} alt="Four seasonal scenes: snowy winter, Easter decorations, a summer cottage by a lake and autumn woodland" fill priority sizes="(max-width: 760px) 100vw, 55vw" /></div>
      </header>
      <section className="shell fy-feature" aria-label="Seasonal highlight"><Link href={celebrationHref(featured.slug)} className="fy-feature__link"><div className="fy-feature__image"><Image src={featured.slug === 'joulu' ? jouluImage : celebrationImage(featured.slug)} alt={featured.alt} fill sizes="(max-width: 680px) 100vw, 300px" /></div><div><p className="eyebrow">Seasonal highlight</p><h2>{featured.name}: {featured.english}</h2><p>{featured.summary}</p></div><span className="fy-feature__action">Explore {featured.name} <span aria-hidden="true">→</span></span></Link></section>
      <section className="shell fy-section" id="celebrations" aria-labelledby="fy-celebrations"><div className="fy-heading"><p className="eyebrow">January to December</p><h2 id="fy-celebrations">A year of things to look forward to.</h2><p>Special dates, the stories behind them, familiar foods and good ideas for enjoying them together. Moving dates below are for 2027.</p></div><div className="fy-grid">{finnishYearCards.map((card) => <Link key={card.slug} href={celebrationHref(card.slug)} className="fy-card"><div className="fy-card__image"><Image src={card.slug === 'joulu' ? jouluImage : celebrationImage(card.slug)} alt={card.alt} fill sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div><div className="fy-card__copy"><span className="fy-date">{datesInText(card.date)}</span><h3>{card.name}</h3><span className="fy-english">{card.english}</span><p>{card.summary}</p><small>{card.status}</small><span className="fy-card__action">Get to know {card.name} <span aria-hidden="true">→</span></span></div></Link>)}</div></section>
      <section className="shell fy-practical"><div><p className="eyebrow">A little planning</p><h2>Is it a day off?</h2><p>Not every celebration is a public holiday, and a flag day does not automatically mean a day off work. On public holidays, check shops, offices and transport before heading out. Your own working arrangements may differ.</p><p>Other public holidays include Epiphany (6 January) and Ascension Day (6 May in 2027).</p></div><div className="fy-links"><Link href="/finnish-year/public-holidays-2027/">Download Finland’s 2027 holiday calendar →</Link><Link href="/family/school-holidays-2027/">School holidays by city →</Link><a href="https://infofinland.fi/en/information-about-finland/finnish-holidays">Finnish public holidays on InfoFinland ↗</a><a href="https://almanakka.helsinki.fi/en/en/flag-days-and-holidays/flag-days-in-2027">Official 2027 flag-day calendar ↗</a><a href="https://almanakka.helsinki.fi/ajankohtaista/arkivapaat-2027">2027 days off (in Finnish) ↗</a><a href="https://www.hsl.fi/en/travelling/bank-holidays-and-changes-to-public-transport-services">HSL holiday timetables ↗</a><Link href="/events/">See our upcoming events →</Link><Link href="/eats/finland-on-a-plate/finnish-food-calendar/">The Finnish food calendar →</Link><Link href="/culture/finnish-year-holidays-and-closures/">Holiday closures and local customs →</Link></div></section>
      <div className="shell fy-note">Reviewed {displayDate(finnishYearReviewed)}. Seasonal images are illustrative. Dates and event arrangements are checked against official sources.</div>
    </main>
  )
}
