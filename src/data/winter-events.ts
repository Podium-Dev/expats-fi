import type { CityEvent } from './events'

// One-time editorial import. Edits and publication status live in Payload.
// Session dates and venue points checked against Helsinki Linked Events
// (https://api.hel.fi/linkedevents/v1/) and the organisers, 26 December 2026.
const expo = {
  location: 'Messukeskus',
  address: 'Messuaukio 1, Helsinki',
  district: 'Pasila',
  coordinates: { latitude: 60.203, longitude: 24.935812 },
  transport: [
    {
      mode: 'Train' as const,
      advice:
        'Exit at Pasila station. Allow about five minutes to walk to the exhibition centre, plus time to find the right hall.',
    },
  ],
}
const music = {
  location: 'Musiikkitalo',
  address: 'Mannerheimintie 13 A, Helsinki',
  district: 'Töölönlahti',
  coordinates: { latitude: 60.1737, longitude: 24.935074 },
  transport: [
    {
      mode: 'Walk' as const,
      advice:
        'Walk from Central Station past Oodi towards Parliament. Allow time to find the hall inside the music centre.',
    },
  ],
}
const orchestra = {
  ...music,
  category: 'Music & nightlife' as const,
  sourceName: 'Helsinki Philharmonic Orchestra',
  timeLabel: '19:00–21:00',
  price: '€8–49.50',
  offerPrice: 8,
  bookingNote:
    'Choose a seat through the orchestra’s ticket link. Check which discounts apply before paying.',
}
const library = {
  category: 'Community & free' as const,
  price: 'Free',
  free: true,
}

type Listing = Omit<
  CityEvent,
  'lastChecked' | 'startDate' | 'endDate' | 'dateLabel' | 'sessionDates' | 'familyFriendly' | 'free'
> & {
  date: string | string[]
  through?: string
  free?: boolean
  familyFriendly?: boolean
}

function listing({ date, through, ...event }: Listing): CityEvent {
  const dates = Array.isArray(date) ? date : [date]
  return {
    free: false,
    familyFriendly: false,
    ...event,
    startDate: dates[0],
    endDate: through || dates[dates.length - 1],
    dateLabel: through ? dates[0] + ' – ' + through : dates.join(', '),
    ...(dates.length > 1 ? { sessionDates: dates.join('\n') } : {}),
    lastChecked: '26 December 2026',
  }
}

export const winterEvents = [
  listing({
    slug: 'adaptive-ice-sports-tapiola-december-2026',
    title: 'Adaptive ice sports in Tapiola',
    category: 'Sports & outdoors',
    date: '2026-12-29',
    timeLabel: '11:15–14:00',
    location: 'Tapiola Training Ice Arena',
    address: 'Urheilupuistontie 3, Espoo',
    district: 'Tapiola',
    coordinates: { latitude: 60.177494, longitude: 24.785734 },
    blurb:
      'Try figure skating or get help taking your first steps on the ice. Espoo lists guidance in English, Finnish and Swedish.',
    description: [
      'Tuesday’s session is for children and young people with disabilities. Instructors offer tips for skaters with a visual impairment from 11:15 to 13:00. Figure skating runs from noon until 14:00, with beginner instruction on the ice for the final hour.',
      'Looking for sled hockey? The city lists it on Monday and Wednesday, with a different timetable. Check the programme for those days before setting out.',
    ],
    price: 'Free entry',
    free: true,
    familyFriendly: true,
    ageNote: 'From about age five.',
    bookingNote: 'No advance registration. For Tuesday, bring skates, a helmet and warm clothes.',
    sourceName: 'City of Espoo',
    sourceUrl: 'https://www.espoo.fi/en/events/espooevents%3Aagrf6t4f7a',
    transport: [
      {
        mode: 'Metro',
        advice:
          'Plan the last part of the trip from Urheilupuisto to the training rink. Check the accessible route for your entrance.',
      },
    ],
  }),
  listing({
    slug: 'ham-english-guided-tour-january-2027',
    title: 'English tour at Helsinki Art Museum',
    category: 'Arts & culture',
    date: '2027-01-02',
    timeLabel: '14:00–14:45',
    location: 'HAM Helsinki Art Museum',
    address: 'Eteläinen Rautatiekatu 8, Helsinki',
    district: 'Kamppi',
    coordinates: { latitude: 60.170155, longitude: 24.930195 },
    blurb:
      'Explore a handful of works from HAM’s current exhibitions with an English-speaking guide on the first Saturday of January.',
    description: [
      'The guide chooses the pieces for this 45-minute introduction. It leaves time to go back to a favourite room afterwards.',
      'The English group starts at 14:00. If you prefer to practise Finnish, that tour starts at 13:00. The Swedish group follows at 15:00.',
    ],
    price: 'Included with museum admission',
    bookingNote:
      'Sign up at the ticket counter on arrival. Places go in arrival order, with no advance reservations.',
    sourceName: 'HAM Helsinki Art Museum',
    sourceUrl: 'https://www.hamhelsinki.fi/en/events/open-guided-tours-8/',
    transport: [
      {
        mode: 'Metro',
        advice:
          'Use Kamppi station and head to Tennispalatsi. Look for the museum entrance on Eteläinen Rautatiekatu.',
      },
    ],
  }),
  listing({
    ...library,
    slug: 'board-games-martinlaakso-spring-2027',
    title: 'Thursday board games at Martinlaakso Library',
    date: [
      '2027-01-07',
      '2027-01-14',
      '2027-01-21',
      '2027-01-28',
      '2027-02-04',
      '2027-02-11',
      '2027-02-18',
      '2027-02-25',
      '2027-03-04',
      '2027-03-11',
      '2027-03-18',
      '2027-03-25',
      '2027-04-01',
      '2027-04-08',
      '2027-04-15',
      '2027-04-22',
      '2027-04-29',
      '2027-05-13',
      '2027-05-20',
      '2027-05-27',
    ],
    timeLabel: '17:00–20:00',
    location: 'Martinlaakso Library',
    address: 'Laajaniityntie 3, Vantaa',
    district: 'Martinlaakso',
    coordinates: { latitude: 60.277206, longitude: 24.851395 },
    blurb:
      'Join a table in Vantaa and get to know people over a game. Some of the rulebooks and cards are in English.',
    description: [
      'The Finnish Board Game Society runs these evenings for young people and adults. If you are new to a group, try asking “Mahtuuko mukaan?” (Is there room for one more?).',
      'The library lists individual Thursdays through May. There is a break on 6 May. Check the language of your game with the table before you sit down.',
    ],
    ageNote: 'Teens and adults.',
    bookingNote:
      'Look for “Pelataan lautapelejä” in the library calendar. Check the selected Thursday before travelling.',
    sourceName: 'City of Vantaa',
    sourceUrl: 'https://tapahtumat.hel.fi/en/events/helsinki%3Aagrfis25z4',
    transport: [
      {
        mode: 'Train',
        advice: 'Look up Martinlaakso station and follow the walking route to Laajaniityntie 3.',
      },
    ],
  }),
  listing({
    slug: 'hifk-assat-helsinki-january-2027',
    title: 'HIFK vs Ässät at Helsinki Ice Hall',
    category: 'Sports & outdoors',
    date: '2027-01-08',
    timeLabel: 'Game starts at 18:30',
    location: 'Helsinki Ice Hall',
    address: 'Nordenskiöldinkatu 11–13, Helsinki',
    district: 'Töölö',
    coordinates: { latitude: 60.18929, longitude: 24.922352 },
    blurb: 'See Helsinki’s HIFK take on Ässät from Pori on a Friday night in Töölö.',
    description: [
      'If this is your first Finnish league hockey game, look for Jäähalli on signs. HIFK lists Friday entry from 90 minutes before the start, leaving time to find your section.',
      'The club page is in Finnish. Ottelut means games and lipunmyynti takes you to ticket sales.',
    ],
    price: 'Ticket required, prices vary by seat',
    bookingNote:
      'Use the club’s match page to check the start time and available seats. The calendar reminder saves the date only.',
    sourceName: 'HIFK',
    sourceUrl: 'https://hifk.fi/ottelut/2027-01-08-183000-hifk-assat/',
    transport: [
      {
        mode: 'Tram or bus',
        advice:
          'Choose Helsingin jäähalli on Nordenskiöldinkatu as the destination and check the return service after the game.',
      },
    ],
  }),
  listing({
    ...library,
    slug: 'finnish-language-cafe-lumo-vantaa-spring-2027',
    title: 'Finnish language café at Lumo Library',
    date: [
      '2027-01-11',
      '2027-01-18',
      '2027-01-25',
      '2027-02-01',
      '2027-02-08',
      '2027-02-15',
      '2027-02-22',
      '2027-03-01',
      '2027-03-08',
      '2027-03-15',
      '2027-03-22',
      '2027-04-05',
      '2027-04-12',
      '2027-04-19',
      '2027-04-26',
      '2027-05-03',
      '2027-05-10',
      '2027-05-17',
      '2027-05-24',
    ],
    timeLabel: '18:00–19:00',
    location: 'Lumo Library',
    address: 'Urpiaisentie 14, Vantaa',
    district: 'Korso',
    coordinates: { latitude: 60.352, longitude: 25.076616 },
    featured: true,
    blurb:
      'Spend an hour speaking Finnish in a small group in Korso. You can bring a friend and you only need a little Finnish to get started.',
    description: [
      'Look for the Järjestöhuone, the room for local groups, inside the library. You will be chatting in Finnish. Bring a topic from your week and a question you would like to try asking.',
      'A useful phrase for your first visit is “Voitko sanoa sen uudelleen hitaasti?” (Can you say that again slowly?). The spring dates skip Easter Monday, 29 March.',
    ],
    bookingNote:
      'Check the library’s session listing. Some basic Finnish is helpful. This is conversation practice.',
    sourceName: 'City of Vantaa',
    sourceUrl: 'https://tapahtumat.hel.fi/en/events/helsinki%3Aagrh6aopam',
    transport: [
      { mode: 'Train', advice: 'Plan a trip to Korso station and the short walk to Urpiaisentie 14.' },
    ],
  }),
  listing({
    ...library,
    slug: 'english-book-club-malminkartano-january-2027',
    title: 'English book club at Malminkartano Library',
    date: '2027-01-12',
    timeLabel: '17:00–18:00',
    location: 'Malminkartano Library',
    address: 'Puustellintie 6, Helsinki',
    district: 'Malminkartano',
    coordinates: { latitude: 60.245884, longitude: 24.859592 },
    blurb:
      'Discuss The Great Gatsby in English and help choose the second book for a new Helsinki reading group.',
    description: [
      'Read F. Scott Fitzgerald’s novel before the first meeting. The library has a few copies set aside at the desk and welcomes readers who get their own copy elsewhere.',
      'Bring a suggestion for the next meeting. This is a chance to help shape the group from the start.',
    ],
    bookingNote: 'Ask early if you need a loan copy. Check the library listing for meeting information.',
    sourceName: 'City of Helsinki',
    sourceUrl: 'https://tapahtumat.hel.fi/en/events/helsinki%3Aagrhi5bmoy',
    transport: [
      {
        mode: 'Train',
        advice: 'Take a commuter train to Malminkartano and check the station exit for Puustellintie.',
      },
    ],
  }),
  listing({
    ...orchestra,
    slug: 'saraste-hadelich-helsinki-january-2027',
    title: 'Saraste and Hadelich at Musiikkitalo',
    date: '2027-01-13',
    sourceUrl: 'https://helsinginkaupunginorkesteri.fi/en/concerts/saraste-hadelich',
    blurb:
      'Hear Augustin Hadelich play Korngold’s Violin Concerto with the Helsinki Philharmonic Orchestra and Jukka-Pekka Saraste.',
    description: [
      'If you know Korngold through films, listen for familiar themes in his violin writing. The orchestra’s introduction traces how the composer carried music from his Hollywood work into the concert hall.',
    ],
  }),
  listing({
    ...library,
    slug: 'koukku-craft-circle-toolo-spring-2027',
    title: 'Koukku craft circle at Töölö Library',
    date: ['2027-01-14', '2027-02-18', '2027-03-18', '2027-04-15', '2027-05-13'],
    timeLabel: '17:30–19:30',
    location: 'Töölö Library',
    address: 'Topeliuksenkatu 6, Helsinki',
    district: 'Töölö',
    coordinates: { latitude: 60.183304, longitude: 24.917463 },
    blurb:
      'Bring a craft project to the library for an evening of making and conversation. People who speak no Finnish are welcome.',
    description: [
      'Head to group room 4 on the fourth floor. The languages around the table depend on who comes along and can include English, Finnish and Swedish.',
      'Choose a small project you can carry home. The group meets on selected Thursdays, so save the dates you want individually.',
    ],
    bookingNote: 'Look for “Käsityöpiiri Koukku” and check the library listing for room changes.',
    sourceName: 'City of Helsinki',
    sourceUrl: 'https://tapahtumat.hel.fi/en/events/helsinki%3Aagre6vtldy',
    transport: [
      {
        mode: 'Tram or bus',
        advice: 'Use Topeliuksenkatu 6 in the journey planner. Look for Töölön kirjasto at the entrance.',
      },
    ],
  }),
  listing({
    ...expo,
    slug: 'matka-travel-fair-helsinki-2027',
    title: 'Matka Travel Fair public days',
    category: 'Arts & culture',
    date: '2027-01-22',
    through: '2027-01-24',
    timeLabel: 'Fri 10:00–19:00, Sat and Sun 10:00–18:00',
    blurb:
      'Plan your first summer trip around Finland or compare ideas for a journey further afield at the travel fair in Pasila.',
    description: [
      'Start with one question for the stands, such as which destinations work without a car or where to go with a toddler. It makes a large travel show easier to navigate.',
      'Admission also includes the Caravan show. Leave some time for it if you are comparing different ways to travel.',
    ],
    price: 'Paid admission. Under-sevens enter free.',
    familyFriendly: true,
    ageNote: 'Children under 12 need an adult.',
    bookingNote: 'These are the public days. Compare advance and door prices on the fair’s ticket page.',
    sourceName: 'Matka Travel Fair',
    sourceUrl: 'https://matka.messukeskus.com/en/tickets-and-opening-hours/',
  }),
  listing({
    ...orchestra,
    slug: 'swan-of-tuonela-helsinki-january-2027',
    title: 'The Swan of Tuonela with Helsinki Philharmonic',
    date: '2027-01-22',
    sourceUrl: 'https://helsinginkaupunginorkesteri.fi/en/concerts/swan-tuonela',
    blurb:
      'Explore the stories of the Kalevala through Sibelius’s Lemminkäinen Suite in the centre of Helsinki.',
    description: [
      'The Swan of Tuonela is one of the four legends in the suite. This Friday concert also features violinist Johan Dalene in the Violin Concerto by Thomas Adès. Read the orchestra’s programme in English before the concert for the story behind the music.',
    ],
  }),
  listing({
    ...expo,
    slug: 'educa-helsinki-2027',
    title: 'Educa for education professionals',
    category: 'Community & free',
    date: '2027-01-29',
    through: '2027-01-30',
    timeLabel: 'Fri 10:00–19:00, Sat 10:00–17:00',
    blurb:
      'A two-day gathering in Pasila for teachers and other education professionals looking to meet colleagues and explore classroom resources.',
    description: [
      'Use the programme to check which sessions run in a language you speak. If you have trained abroad, take a question about everyday classroom practice along to the stands.',
    ],
    price: 'Free with visitor registration',
    free: true,
    bookingNote:
      'Register online or at the entrance. Check the visitor information and bring your registration details.',
    sourceName: 'Educa',
    sourceUrl: 'https://educa.messukeskus.com/en/info/',
  }),
  listing({
    slug: 'vegemessut-helsinki-2027',
    title: 'Vegemessut vegan food fair',
    category: 'Food & markets',
    date: '2027-01-29',
    through: '2027-01-31',
    timeLabel: 'Fri 16:00–20:00, weekend entry by timed session',
    location: 'Merikaapelihalli, Cable Factory',
    address: 'Kaapeliaukio 3, Helsinki',
    district: 'Ruoholahti',
    coordinates: { latitude: 60.162148, longitude: 24.905972 },
    blurb:
      'Meet vegan food producers and find new ingredients to look out for in Finnish shops. Public sessions start on Friday afternoon.',
    description: [
      'The hall at Kaapelitehdas has the same exhibitors across the weekend. Choose the time that suits you. A standard ticket gives you one session.',
      'Saturday slots run 10:00–12:30, 13:00–16:00 and 16:30–19:00. Sunday slots run 10:00–13:30 and 14:00–17:00. Check the exact slot on your ticket.',
    ],
    price: '€15–20 per session plus €2 ticket fee',
    offerPrice: 17,
    bookingNote: 'Book a timed entry. Friday’s earlier trade programme is for professionals.',
    sourceName: 'Vegemessut',
    sourceUrl: 'https://www.vegemessut.fi/liput',
    programmeLinks: [
      { title: 'Visitor information in English', url: 'https://www.vegemessut.fi/in-english' },
    ],
    transport: [
      {
        mode: 'Metro',
        advice: 'The organiser lists a 600-metre walk from Ruoholahti metro station to the Cable Factory.',
      },
    ],
  }),
  listing({
    ...expo,
    slug: 'helsinki-international-boat-show-2027',
    title: 'Helsinki International Boat Show',
    category: 'Sports & outdoors',
    date: '2027-02-12',
    through: '2027-02-21',
    timeLabel: 'Weekdays 11:00–19:00, weekends 10:00–18:00',
    blurb:
      'See boats, fishing gear and watersports equipment in Pasila. Families can make use of a special admission offer on the final weekend.',
    description: [
      'If a Finnish summer on the water is new to you, start with the sections for beginners and look at the gear before committing to a purchase.',
      'From Friday 19 to Sunday 21 February, under-18s have free entry with an adult. The first weekend has different admission terms.',
    ],
    price: 'Paid admission. Under-sevens enter free.',
    familyFriendly: true,
    ageNote: 'Children under 12 need an adult.',
    bookingNote:
      'Check your visit date against the ticket conditions before paying, especially during the school winter break.',
    sourceName: 'Helsinki International Boat Show',
    sourceUrl: 'https://vene.messukeskus.com/en/info/open-hours-tickets/',
  }),
  listing({
    ...music,
    slug: 'anahita-abbasi-musiikkitalo-2027',
    title: 'Composer talk with Anahita Abbasi',
    category: 'Arts & culture',
    date: '2027-02-18',
    timeLabel: '13:15–14:45',
    location: 'Musiikkitalo, Auditorium',
    blurb: 'Join a public afternoon lecture at the Sibelius Academy with visiting composer Anahita Abbasi.',
    description: [
      'The academy invites composers to talk through their work and ideas. This session is part of the Musica nova Helsinki programme. Look for the first-floor Auditorium when you arrive.',
    ],
    price: 'Free',
    free: true,
    bookingNote:
      'Check the festival listing for room details, accessibility and the language of the talk before going.',
    sourceName: 'Musica nova Helsinki',
    sourceUrl: 'https://musicanova.fi/en/event/lecture-series-on-music-of-our-time-anahita-abbasi/',
  }),
  listing({
    ...music,
    slug: 'nyky-ensemble-musica-nova-2027',
    title: 'NYKY Ensemble at Musica nova Helsinki',
    category: 'Music & nightlife',
    date: '2027-02-19',
    timeLabel: '14:00–15:00',
    location: 'Musiikkitalo, Sonore Hall',
    blurb:
      'Hear a concert shaped by stopwatches, spoken instructions and improvisation. The Sibelius Academy’s NYKY Ensemble joins Switzerland’s KlangLab.',
    description: [
      'First comes neon by Tansy Davies, written for seven performers. In Fritz Hauser’s TIMESTRETCH, listen for the way percussion and electric guitars come in and out of focus as the players make choices in real time.',
    ],
    price: 'Free',
    free: true,
    bookingNote: 'Check the festival’s entry instructions and allow time to find Sonore Hall.',
    sourceName: 'Musica nova Helsinki',
    sourceUrl: 'https://musicanova.fi/en/event/neon-timestretch-2/',
  }),
  listing({
    slug: 'k-freeze-klub-suvilahti-2027',
    title: 'K-Freeze Klub in Suvilahti',
    category: 'Music & nightlife',
    date: '2027-02-25',
    timeLabel: '14:30–20:15',
    location: 'Tiivistämö',
    address: 'Kaasutehtaankatu 1, Helsinki',
    district: 'Suvilahti',
    coordinates: { latitude: 60.18695, longitude: 24.973217 },
    blurb:
      'A free school holiday K-pop afternoon for all ages. Watch dance performances or step in when you recognise a routine.',
    description: [
      'Random Play Dance rounds give you a way to join in for part of a song. Take a friend who knows the choreography or go along to watch the groups perform.',
    ],
    price: 'Free',
    free: true,
    familyFriendly: true,
    ageNote: 'All ages.',
    bookingNote: 'Check the city listing for any changes to the timetable and entry arrangements.',
    sourceName: 'City of Helsinki',
    sourceUrl: 'https://tapahtumat.hel.fi/en/events/helsinki%3Aagrh7uo7ym',
    transport: [
      {
        mode: 'Metro',
        advice:
          'Plan the walk from Kalasatama metro station into Suvilahti. Follow the venue signs for Tiivistämö.',
      },
    ],
  }),
]
