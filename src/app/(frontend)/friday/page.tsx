import { datesInText, displayDate, eventDates } from '@/lib/display-date'
import Link from 'next/link'
import { getArticles, getNewsStories, getEvents, getBusinesses } from '@/lib/content'
import { inWindow, helsinkiDateKey } from '@/lib/events'
export const dynamic = 'force-dynamic'
export const metadata = {
  title: 'The Friday briefing · Weekend picks for Finland',
  description: 'Preview weekend events in Helsinki, practical Finland news, a local business and a Finnish word of the week.',
  alternates: { canonical: '/friday/' },
}
export default async function Briefing() {
  const [stories, articles, events, businesses] = await Promise.all([
    getNewsStories({ limit: 3 }),
    getArticles({ limit: 20 }),
    getEvents({ upcoming: true }),
    getBusinesses(),
  ])
  const date = helsinkiDateKey()
  const news = stories.filter((story) => {
    const age = Date.parse(date) - Date.parse(helsinkiDateKey(new Date(story.publishedAt)))
    return age >= 0 && age < 7 * 86400000
  })
  const week = Math.floor((Date.parse(date) + 3 * 86400000) / 604800000)
  const words = [
    'viikonloppu · weekend',
    'kirjasto · library',
    'tapaaminen · meeting',
    'naapuri · neighbour',
    'tapahtuma · event',
    'retki · outing',
    'kiitos · thank you',
  ]
  const guide = articles[week % articles.length],
    business = businesses[week % businesses.length]
  const weekend = events.filter((e) => inWindow(e.startDate, e.endDate, 'weekend')).slice(0, 4)
  return (
    <main id="main" className="shell section briefing">
      <p className="eyebrow">Preview · {displayDate(date)}</p>
      <h1>The Friday briefing</h1>
      <section className="action-panel">
        <h2>This weekend in Helsinki</h2>
        {weekend.map((e) => (
          <p key={e.slug}>
            <Link href={'/events/' + e.slug + '/'}>{e.title}</Link> · {eventDates(e)}
          </p>
        ))}
        {!weekend.length && <Link href="/explore/">Choose a day out in Helsinki →</Link>}
      </section>
      <section className="action-panel">
        <h2>{news.length ? 'From the newsroom' : 'Latest from the archive'}</h2>
        {(news.length ? news : stories.slice(0, 2)).map((n) => (
          <p key={n.slug}>
            <Link href={'/news/' + n.slug + '/'}>{datesInText(n.title)}</Link>
          </p>
        ))}
        <Link href="/news/">Browse the latest stories →</Link>
      </section>
      {guide && (
        <section className="action-panel">
          <h2>One practical guide</h2>
          <Link href={'/resources/' + guide.slug + '/'}>{datesInText(guide.title)}</Link>
          <p>{datesInText(guide.description)}</p>
        </section>
      )}
      {business && (
        <section className="action-panel">
          <h2>{business.sponsored ? 'Sponsored listing' : 'Local spotlight'}</h2>
          <Link href={'/businesses/' + business.slug + '/'}>{business.name}</Link>
          <p>{business.summary}</p>
        </section>
      )}
      <p className="eyebrow">Finnish word of the week</p>
      <h2>{words[week % words.length]}</h2>
      <p>Delivery is pending. Choose or remove the Friday briefing in your account.</p>
      <div className="quick-links">
        <Link href="/account/#account-details">Manage email preferences</Link>
        <Link href="/register/">Create an account</Link>
      </div>
    </main>
  )
}
