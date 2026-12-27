import Link from 'next/link'
import { DatesHeader } from '@/components/DatesHeader'
import {
  holidayPath,
  schoolDates,
  schoolsPath,
  schoolYears,
  termSource,
  tampereDecision,
} from '@/data/holiday-dates'
import { displayDate } from '@/lib/display-date'
import { socialMetadata } from '@/lib/seo'

const title = 'School holidays in Finland in 2027'
const intro =
  'Compare school term dates and breaks in Helsinki, Espoo, Vantaa, Tampere, Turku and Oulu. Each city has its own calendar file with six key dates or breaks.'
export const metadata = socialMetadata({
  title,
  description: intro,
  path: schoolsPath,
  image: '/images/heroes/family-parents-and-children.webp',
})

export default function SchoolHolidays() {
  return (
    <main id="main" className="shell planning-dates">
      <DatesHeader
        title={title}
        path={schoolsPath}
        intro={intro}
        parent={{ name: 'Family life', path: '/family/' }}
        note="These dates cover municipal comprehensive schools, using Finnish-language schedules where a city separates them. Verify your own school’s exceptions before booking travel."
      />
      <nav className="planning-actions" aria-label="Choose a school calendar">
        {schoolYears.map((city) => (
          <a key={city.slug} href={'#' + city.slug}>
            {city.name}
          </a>
        ))}
      </nav>
      <section className="planning-facts">
        <div>
          <h2>When is winter break?</h2>
          <p>
            Look for <span lang="fi">talviloma</span> or <span lang="fi">hiihtoloma</span>. Week 8 starts on
            22 February in the capital region and Turku. Tampere takes week 9 from 1 March. Oulu takes week 10
            from 8 March.
          </p>
        </div>
        <div>
          <h2>When does summer start?</h2>
          <p>
            The last day of the school year is Saturday 5 June. Check the school’s ceremony time before
            arranging a flight. Autumn term starts on Wednesday 11 August in all six city schedules.
          </p>
        </div>
      </section>
      <section aria-label="School term dates by city">
        <p className="planning-hint">
          Each .ics file includes the start and end of spring term, the autumn start, and the winter, autumn
          and Christmas breaks as published. Some cities include the weekend. Import once and check for
          changes separately.
        </p>
        <div className="school-dates">
          {schoolYears.map((city) => (
            <article id={city.slug} key={city.slug}>
              <h2>{city.name}</h2>
              <dl>
                {schoolDates(city).map(({ title, start, end }) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>
                      <time dateTime={start}>{displayDate(start)}</time>
                      {start !== end && (
                        <>
                          {' '}
                          – <time dateTime={end}>{displayDate(end)}</time>
                        </>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <p>{city.note}</p>
              {city.slug === 'tampere' && (
                <p>
                  <a href={tampereDecision}>October decision on Tampere’s start date (Finnish) ↗</a>
                </p>
              )}
              <footer>
                <a
                  className="button button--small"
                  href={'/calendars/school-' + city.slug + '-2027/'}
                  download
                >
                  Save {city.name} dates (.ics)
                </a>
                <a href={city.source}>Check {city.name}’s timetable ↗</a>
              </footer>
            </article>
          ))}
        </div>
      </section>
      <section id="sources" className="planning-sources">
        <h2>Which calendar applies to my child?</h2>
        <p>
          Use the city timetable linked under each school calendar. Check separate dates for pre-primary
          education, daycare, international schools and upper secondary schools. Read the school’s messages
          about changes to individual teaching days.
        </p>
        <p>
          To ask the school in Finnish, try{' '}
          <span lang="fi">“Onko koulullamme poikkeuksia kaupungin loma-aikoihin?”</span> This asks whether
          your school has exceptions to the city’s holiday dates.
        </p>
        <ul>
          <li>
            <a href={termSource}>Finnish National Agency for Education · School year 2026–27 (Finnish)</a>
          </li>
          <li>
            <Link href="/resources/school-holidays-finland-by-city-2027/">Plan childcare and compare school breaks by city</Link>
          </li>
          <li>
            <Link href={holidayPath}>Public and bank holidays in 2027</Link>
          </li>
          <li>
            <Link href="/family/schooling-in-helsinki/">Starting school in Helsinki</Link>
          </li>
          <li>
            <Link href="/learn-finnish/email-templates/">Write to the school in Finnish</Link>
          </li>
          <li>
            <Link href="/family/things-to-do-with-kids/">School holiday ideas for families</Link>
          </li>
        </ul>
        <Link href="/about/#corrections">Suggest a correction →</Link>
      </section>
    </main>
  )
}
