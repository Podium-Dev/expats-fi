import { datesInText, eventDates } from '@/lib/display-date'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { HubStructuredData } from '@/components/HubStructuredData'
import { getEvents } from '@/lib/content'
import { eventsInWindow } from '@/lib/events'
import { decemberEventsReviewed, jouluCalendarEvents as seasonal } from '@/data/december-events'
import { jouluDates, jouluGuideImages, jouluGuides, jouluImage, jouluYear } from '@/data/joulu'
import { socialMetadata } from '@/lib/seo'
import './joulu.css'

export const metadata: Metadata = socialMetadata({ title: 'Joulu: Christmas in Finland and Helsinki December events 2026', description: 'Finnish Christmas traditions, December events, Independence Day, festive food and practical holiday tips in Helsinki and Finland.', path: '/joulu/', image: jouluImage })
export const dynamic = 'force-dynamic'

export default async function JouluPage() {
  const seasonalSlugs = new Set(seasonal.map((event) => event.slug))
  const jouluCalendarEvents = (await getEvents()).filter((event) => seasonalSlugs.has(event.slug))
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Helsinki' })
  return (
    <main id="main" className="joulu-page">
      <HubStructuredData name="Joulu: December in Finland" description="A guide to Finnish Christmas, December events, traditions, food and holiday planning." path="/joulu/" items={jouluGuides.map((guide) => ({ name: guide.title, path: `/joulu/${guide.slug}/` }))} />
      <header className="shell joulu-hero">
        <div className="joulu-hero__copy">
          <Link className="joulu-back" href="/finnish-year/">← The Finnish Year</Link>
          <p className="eyebrow">A little Finnish festive season · {jouluYear}</p>
          <h1>Joulu<span>December in Finland.</span></h1>
          <p>Whether it is your first Finnish Christmas or your tenth, here is a little help finding the festive things that feel right for you. From Independence Day and Lucia to Christmas markets, good food and quiet moments.</p>
          <a className="joulu-button" href="#calendar">See what’s on <span aria-hidden="true">↓</span></a>
        </div>
        <div className="joulu-hero__image"><Image src={jouluImage} alt="A festive Finnish table with glögi, star-shaped Christmas pastries, evergreen and candlelight" fill priority sizes="(max-width: 760px) 100vw, 48vw" /><span>Hyvää joulua!</span></div>
      </header>
      <nav className="shell joulu-jump" aria-label="Joulu sections"><a href="#calendar">December calendar</a><a href="#events">Things to do</a><a href="#guides">Traditions & food</a><a href="#practical">Good to know</a></nav>
      <section id="calendar" className="shell joulu-section">
        <div className="joulu-heading"><p className="eyebrow">Dates worth saving</p><h2>December, day by day.</h2><p>A few special dates and what they mean here. Not all of them are public holidays.</p></div>
        <div className="joulu-dates">{jouluDates.map((item) => <article key={item.date}><div className="joulu-date">{datesInText(`${item.date} ${item.date.endsWith('Jan') ? jouluYear + 1 : jouluYear}`)}</div><div><h3>{item.name}</h3><span>{item.english}</span><p>{item.description}</p></div></article>)}</div>
      </section>
      <section id="events" className="joulu-events-wrap"><div className="shell joulu-section">
        <div className="joulu-heading"><p className="eyebrow">Out and about · Helsinki {jouluYear}</p><h2>Make a little festive plan.</h2><p>Markets, skating, family days and celebrations. Dates, prices and official links in one place.</p></div>
        <div className="joulu-events">
          {eventsInWindow(jouluCalendarEvents.filter((event) => !event.soldOut)).map((event) => (
            <article key={event.slug} className="joulu-event">
              <div className="joulu-event__top"><span>{eventDates(event)}</span><small>{event.endDate < today ? 'Past event' : event.price}</small></div>
              <h3>{event.title}</h3>
              <p className="joulu-place">{event.location} · {event.timeLabel}</p>
              <p>{event.blurb}</p>
              <p className="joulu-note">{event.bookingNote}</p>
              <Link href={`/events/${event.slug}/`}>Event details →</Link>
            </article>
          ))}
        </div>
        {jouluCalendarEvents.some(e=>e.endDate<today) && <details className="action-panel"><summary>Past events</summary>{jouluCalendarEvents.filter(e=>e.endDate<today).map(e=><p key={e.slug}>{eventDates(e)} · <Link href={'/events/'+e.slug+'/'}>{e.title}</Link></p>)}</details>}
        <aside className="joulu-callout"><strong>A little change to the usual plans</strong><p>Seurasaari’s popular Christmas Path is not taking place in 2026. The organisers have confirmed the cancellation. <a href="https://www.joulupolku.fi/seurasaari-christmas-path/">Read their update.</a></p></aside>
      </div></section>
      <section id="guides" className="shell joulu-section"><div className="joulu-heading"><p className="eyebrow">Make it your own</p><h2>A little more about Joulu.</h2><p>Get acquainted with the traditions and foods that make the season special here.</p></div><div className="joulu-guides">{jouluGuides.map((guide, index) => <Link className={`joulu-guide joulu-guide--${index}`} key={guide.slug} href={`/joulu/${guide.slug}/`}><div className="joulu-guide__image"><Image src={jouluGuideImages[guide.slug].src} alt={jouluGuideImages[guide.slug].alt} fill sizes="(max-width: 680px) 100vw, (max-width: 900px) 48vw, 32vw" /></div><div className="joulu-guide__copy"><span>{guide.label}</span><h3>{guide.title}</h3><p>{guide.summary}</p><span className="joulu-guide__arrow" aria-hidden="true">↗</span></div></Link>)}</div></section>
      <section id="practical" className="shell joulu-section joulu-practical"><div><p className="eyebrow">Before you head out</p><h2>A few useful things.</h2><p>Christmas can be a quiet time for shops and services. Check holiday hours and your journey before setting off, and post gifts early if you are sending something home.</p></div><div className="joulu-practical__links"><a href="https://www.posti.fi/en/christmas/dates">Posti’s Christmas mailing dates ↗</a><a href="https://www.hsl.fi/en/travelling/bank-holidays-and-changes-to-public-transport-services">HSL holiday timetables ↗</a><a href="https://www.hel.fi/en/news/helsinki-in-winter-invites-you-to-enjoy-yourself-from-holiday-markets-to-new-years-celebrations">City of Helsinki seasonal programme ↗</a><Link href="/events/">More upcoming events →</Link></div></section>
      <div className="shell joulu-checked"><p>Event details checked {datesInText(decemberEventsReviewed)}. Schedules and availability can change; please check organisers before heading out.</p><p>Traditions: <a href="https://finland.fi/christmas/a-time-of-tradition/">thisisFINLAND</a> · <a href="https://finland.fi/facts-stats-and-info/the-finnish-flag/">Finnish flag days</a>. Header image is an illustrative seasonal image.</p></div>
    </main>
  )
}
