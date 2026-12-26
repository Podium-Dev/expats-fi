import Link from 'next/link'
import { DatesHeader } from '@/components/DatesHeader'
import { celebrationHref, finnishYearImage } from '@/data/finnish-year'
import {
  almanacUrl,
  bankUrl,
  holidayPath,
  holidayNamesUrl,
  holidays,
  holidaysUrl,
  schoolsPath,
} from '@/data/holiday-dates'
import { displayDate } from '@/lib/display-date'
import { socialMetadata } from '@/lib/seo'

const title = 'Public holidays in Finland in 2027'
const intro =
  'Check which holidays fall on a weekday, learn their Finnish names and download the dates for your calendar. Midsummer Eve and Christmas Eve are marked separately.'
export const metadata = socialMetadata({
  title,
  description: intro,
  path: holidayPath,
  image: finnishYearImage,
})
const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'UTC' })

export default function HolidayDates() {
  return (
    <main id="main" className="shell planning-dates">
      <DatesHeader
        title={title}
        path={holidayPath}
        intro={intro}
        parent={{ name: 'The Finnish Year', path: '/finnish-year/' }}
        note="The University of Helsinki counts eight weekdays off in 2027, including the two eves. Your working hours depend on your shift schedule and employment terms."
      />
      <nav className="planning-actions" aria-label="Holiday calendars">
        <a className="button" download href="/calendars/finland-holidays-2027/">
          Download 15 dates (.ics)
        </a>
        <Link className="text-link" href={schoolsPath}>
          School holidays in six cities →
        </Link>
      </nav>
      <p className="planning-hint">
        The file includes 13 public holidays and both eves as all-day entries. Import it once. It leaves your
        availability free and won’t update automatically.
      </p>
      <section aria-labelledby="year-list">
        <h2 id="year-list">Which days fall on a weekend?</h2>
        <p>
          May Day, Christmas Day and Boxing Day all fall on the weekend in 2027. Independence Day is a Monday.
        </p>
        <ol className="holiday-list">
          {holidays.map(({ date, english, finnish, guide, eve, weekend }) => (
            <li key={date}>
              <time dateTime={date}>
                {weekday.format(new Date(date))} <span>{displayDate(date)}</span>
              </time>
              <div>
                {guide ? <Link href={celebrationHref(guide)}>{english}</Link> : <strong>{english}</strong>}{' '}
                <span lang="fi">{finnish}</span>
              </div>
              <small data-day={eve ? 'eve' : weekend ? 'weekend' : 'weekday'}>
                {eve ? 'Eve · bank holiday' : weekend ? 'Weekend' : 'Weekday'}
              </small>
            </li>
          ))}
        </ol>
      </section>
      <section className="planning-facts">
        <div>
          <h2>When are the long weekends?</h2>
          <p>
            For a Monday-to-Friday schedule with public holidays off, New Year gives you Friday 1 to Sunday 3
            January. Easter stretches from Friday 26 to Monday 29 March. Independence Day makes 4 to 6
            December a three-day weekend.
          </p>
          <p>
            Ascension Day is Thursday 6 May. Check whether you need annual leave on Friday 7 May before
            booking a four-day trip. School and workplace closures can differ.
          </p>
        </div>
        <div>
          <h2>What happens on the two eves?</h2>
          <p>
            The Bank of Finland lists Friday 25 June and Friday 24 December as bank holidays. Many people also
            have time off. Confirm opening times with your branch and ask about payment cut-offs if a deposit
            or rent is due.
          </p>
          <p>
            Check individual shop hours and transport timetables. A flag outside a building can simply mark an
            occasion. See{' '}
            <Link href="/culture/finnish-year-holidays-and-closures/">how holiday closures work</Link> and the{' '}
            <Link href="/resources/guide-employment-employment-contract/">employment contract checklist</Link>
            .
          </p>
        </div>
      </section>
      <section id="sources" className="planning-sources">
        <h2>Where to check the dates</h2>
        <ul>
          <li>
            <a href={almanacUrl}>University of Helsinki Almanac Office · Weekdays off in 2027 (Finnish)</a>
          </li>
          <li>
            <a href={bankUrl}>Bank of Finland · Bank holidays</a>
          </li>
          <li>
            <a href={holidaysUrl}>InfoFinland · Finnish holidays and traditions</a>
          </li>
          <li>
            <a href={holidayNamesUrl}>Kalenterissa.fi · 2027 dates and Finnish names</a>
          </li>
        </ul>
        <Link href="/about/#corrections">Suggest a correction →</Link>
      </section>
    </main>
  )
}
