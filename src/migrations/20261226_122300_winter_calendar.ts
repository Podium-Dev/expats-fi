import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { eventAdditions } from '../data/event-additions'
import type { CityEvent } from '../data/events'
import { winterEvents } from '../data/winter-events'
import { eventDay } from '../lib/events'

const reviews: Record<string, Partial<CityEvent>> = {
  'burghers-house-christmas-2026': {
    sessionDates: [
      '2026-11-25',
      '2026-11-26',
      '2026-11-27',
      '2026-11-28',
      '2026-11-29',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
      '2026-12-09',
      '2026-12-10',
      '2026-12-11',
      '2026-12-12',
      '2026-12-13',
      '2026-12-16',
      '2026-12-17',
      '2026-12-18',
      '2026-12-19',
      '2026-12-20',
      '2026-12-23',
      '2026-12-26',
      '2026-12-27',
      '2026-12-30',
      '2026-12-31',
      '2027-01-02',
      '2027-01-03',
    ].join('\n'),
    timeLabel: '11:00–17:00',
    coordinates: { latitude: 60.1754, longitude: 24.956152 },
    description: [
      'Step inside the museum on Kristianinkatu before it closes in January. The museum’s Christmas programme includes a reading of Topelius stories in Finnish in the courtyard building from 14:00 to 15:00 on 27 December.',
      'The museum is closed on Mondays and Tuesdays and on New Year’s Day. The final opening day is Sunday 3 January.',
    ],
    programmeLinks: [
      {
        title: 'Museum hours and holiday closures',
        url: 'https://www.helsinginkaupunginmuseo.fi/en/opening-hours/',
      },
    ],
  },
  'manta-christmas-market-2026': { timeLabel: '11:00–19:00' },
  'lux-helsinki-2026-2027': {
    timeLabel: '17:00–22:00',
    description: [
      'Start at Railway Square and follow the lights into Kaisaniemi Park, or start at the harbour and walk up Sofiankatu towards Senate Square. You can visit the artworks in any order.',
      'The festival runs over eight evenings. A selection of works is also on view in the morning on 4 and 5 January. Check the programme for those locations and times.',
    ],
    programmeLinks: [
      {
        title: 'Installation hours and route',
        url: 'https://luxhelsinki.fi/en/info-3/frequently-asked-questions/',
      },
    ],
  },
  'helsinki-new-year-kansalaistori-2026': {
    timeLabel: 'Families 17:00–18:00, evening concert from 22:15',
    description: [
      'Hevisaurus starts the family show at 17:00. Expect lasers and pyrotechnics towards the end of the show, just before 18:00.',
      'The evening concert starts at 22:15 and features Linda Lampenius, ibe, Ida and Sexmane. Entry to both parts is free. Check the city’s route information before leaving home.',
    ],
    programmeLinks: [
      { title: 'Programme and visitor information', url: 'https://helsinginuusivuosi.fi/en/info-2/' },
    ],
  },
  'asa-tavastia-december-2026': {
    timeLabel: 'Doors at 19:00, show at 20:30',
    soldOut: true,
    bookingNote: 'Tavastia lists the show as sold out. Check the venue directly for any changes.',
  },
}

export async function up({ payload, req }: MigrateUpArgs) {
  // The old application displayed these additions even when a record had been
  // unpublished. Check every status before importing, including private drafts.
  for (const event of [...eventAdditions, ...winterEvents]) {
    const {
      docs: [existing],
    } = await payload.find({
      collection: 'events',
      where: { slug: { equals: event.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
      req,
    })
    const review = reviews[event.slug]
    const patch = review ? { ...review, lastChecked: '26 December 2026' } : {}
    if (existing) {
      // Only refresh a pristine local seed. Never write into a draft or an editor's revision.
      if (
        !review ||
        existing.status !== 'published' ||
        existing.createdAt !== existing.updatedAt ||
        existing.title !== event.title ||
        existing.sourceUrl !== event.sourceUrl ||
        existing.timeLabel !== event.timeLabel ||
        existing.sessionDates ||
        (existing.programmeLinks &&
          JSON.stringify(existing.programmeLinks) !== JSON.stringify(event.programmeLinks)) ||
        existing.lastChecked !== event.lastChecked ||
        existing.bookingNote !== event.bookingNote ||
        eventDay(existing.startDate) !== event.startDate ||
        eventDay(existing.endDate) !== event.endDate ||
        JSON.stringify(existing.description) !== JSON.stringify(event.description)
      )
        continue
      await payload.update({ collection: 'events', id: existing.id, data: patch, overrideAccess: true, req })
      continue
    }
    await payload.create({
      collection: 'events',
      data: {
        ...event,
        ...patch,
        status: 'published',
        startDate: event.startDate + 'T00:00:00.000Z',
        endDate: event.endDate + 'T00:00:00.000Z',
      },
      overrideAccess: true,
      req,
    })
  }
}

export async function down() {
  // Retain links, edited records and the archive on rollback.
}
