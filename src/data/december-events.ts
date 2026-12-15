import type { CityEvent } from './events'

export const decemberEventsReviewed = '2 December 2026'

const cityWinter = 'https://www.hel.fi/en/news/helsinki-in-winter-invites-you-to-enjoy-yourself-from-holiday-markets-to-new-years-celebrations'
const iceHall = { location: 'Helsinki Ice Hall', address: 'Nordenskiöldinkatu 11–13, Helsinki', district: 'Töölö', coordinates: { latitude: 60.1892, longitude: 24.9219 } }
const tavastia = { location: 'Tavastia', address: 'Urho Kekkosen katu 4–6, Helsinki', district: 'Kamppi', coordinates: { latitude: 60.1685, longitude: 24.9325 } }

type DecemberEvent = Omit<CityEvent, 'lastChecked' | 'endDate' | 'description' | 'transport'> & {
  endDate?: string
  lastChecked?: string
  description: string
  travel: string
}

function listing({ travel, description, ...event }: DecemberEvent): CityEvent {
  return {
    ...event,
    endDate: event.endDate ?? event.startDate,
    description: [description],
    lastChecked: event.lastChecked ?? decemberEventsReviewed,
    transport: [{ mode: 'Tram or bus', advice: travel }],
  }
}

// Keep the seasonal guide and main calendar on the same dates, prices and links.
export const jouluCalendarEvents = [
  listing({
    slug: 'burghers-house-christmas-2026', title: 'Christmas at Burgher’s House', category: 'Arts & culture',
    lastChecked: '15 December 2026',
    programmeLinks: [
      { title: 'Topelius story times (in Finnish)', url: 'https://www.helsinginkaupunginmuseo.fi/tapahtuma/topeliuksen-joulusatuja-191226/' },
      { title: 'Christmas decoration workshop (in Finnish)', url: 'https://www.helsinginkaupunginmuseo.fi/tapahtuma/kuusenkaramelleja-kamarissa-201226/' },
    ],
    startDate: '2026-11-25', endDate: '2027-01-03', dateLabel: '25 November to 3 January', timeLabel: 'Wednesday to Sunday; hours vary',
    location: 'Burgher’s House Museum', address: 'Kristianinkatu 12, Helsinki', district: 'Kruununhaka',
    coordinates: { latitude: 60.1746, longitude: 24.9547 },
    blurb: 'Step into a small wooden home dressed for a mid-1800s Helsinki Christmas.',
    description: 'Pop into the courtyard building for a free hour of Finnish Christmas stories by Zachris Topelius on 19 or 27 December, or 2 or 3 January, from 14:00 to 15:00. The readings are in Finnish. Prefer something hands-on? On Sunday 20 December from 14:00 to 15:00, try making the sweet-shaped decorations families used to hang on their trees. No advance booking is listed for these sessions.',
    price: 'Free entry', free: true, familyFriendly: true,
    bookingNote: 'Closed 6, 24 and 25 December and 1 January. Check the museum’s opening hours for your date.',
    sourceName: 'Helsinki City Museum', sourceUrl: 'https://www.helsinginkaupunginmuseo.fi/en/christmas-at-the-museums-2026/',
    travel: 'Plan for Kristianinkatu 12, or walk over from Senate Square.',
  }),
  listing({
    slug: 'helsinki-christmas-market-2026', title: 'Helsinki Christmas Market (Tuomaan Markkinat)', category: 'Food & markets',
    startDate: '2026-11-27', endDate: '2026-12-22', dateLabel: '27 November to 22 December', timeLabel: 'Sun–Thu 11:00–19:00 · Fri–Sat 11:00–20:00',
    location: 'Senate Square', address: 'Senaatintori, Helsinki', district: 'Kruununhaka', coordinates: { latitude: 60.1694, longitude: 24.9529 },
    blurb: 'Local makers, hot food and a free wooden carousel under the steps of Helsinki Cathedral.',
    description: 'If you only make it to one market, this is a good starting point. Bring the kids for a carousel ride, browse the stalls for gifts, or stop by for something warm on the way home.',
    price: 'Free entry; purchases extra', free: true, familyFriendly: true, featured: true,
    bookingNote: 'No entry ticket. Check the market programme for specific activities.',
    sourceName: 'Helsinki Christmas Market', sourceUrl: 'https://tuomaanmarkkinat.fi/en/info-3/frequently-asked-questions-2/',
    travel: 'Use the Senate Square area stops or walk from University of Helsinki metro station.',
  }),
  listing({
    slug: 'manta-christmas-market-2026', title: 'Manta’s Christmas Market & skating rink', category: 'Food & markets',
    startDate: '2026-12-04', endDate: '2027-01-06', dateLabel: '4 December to 6 January', timeLabel: 'Usually 11:00–19:00; check holiday hours',
    location: 'Havis Amanda Square', address: 'Havis Amanda, Helsinki', district: 'Kauppatori', coordinates: { latitude: 60.1672, longitude: 24.9509 },
    blurb: 'Go for a skate beneath the covered rink, then warm up with something from the market stalls by the harbour.',
    description: 'The rink gives the market something to do beyond browsing and eating. Bring your own skates if you have them, or check the organiser’s hire information before setting off.',
    price: 'Free entry; skate hire costs extra', free: true, familyFriendly: true,
    bookingNote: 'Check the organiser’s page for skating sessions, rental details and holiday hours.',
    sourceName: 'Manta’s Christmas Market', sourceUrl: 'https://mantanjoulutori.fi/en/',
    travel: 'Use the Market Square area stops or walk down Esplanadi towards the harbour.',
  }),
  listing({
    slug: 'malmitalo-christmas-family-day-2026', title: 'Christmas Market and Family Day at Malmitalo', category: 'Community & free',
    startDate: '2026-12-05', dateLabel: 'Saturday 5 December', timeLabel: '10:00–15:00',
    location: 'Malmitalo', address: 'Ala-Malmin tori 1, Helsinki', district: 'Malmi', coordinates: { latitude: 60.2512, longitude: 25.0111 },
    blurb: 'A free family day with festive workshops, films and a visit from Santa.',
    description: 'This is a good option if you want to make something with the kids or see Santa without relying on the weather. The separate Mutaveijarit concerts are at 10:30 and 14:00.',
    price: 'Free family day; separate concerts €8', free: true, familyFriendly: true,
    bookingNote: 'The family day is free to enter. Book the optional concerts separately via the city programme.',
    sourceName: 'City of Helsinki', sourceUrl: cityWinter,
    travel: 'Take a train or bus to Malmi station, beside the cultural centre.',
  }),
  listing({
    slug: 'independence-day-student-procession-2026', title: 'Independence Day student torchlight procession', category: 'Community & free',
    startDate: '2026-12-06', dateLabel: 'Sunday 6 December', timeLabel: '15:30 ceremony · procession around 16:30',
    location: 'Hietaniemi Cemetery to central Helsinki', address: 'Hietaniemenkatu 18, Helsinki', district: 'Hietaniemi',
    blurb: 'Watch the capital region’s students mark Independence Day with a torchlit walk into town.',
    description: 'The wreath-laying ceremony is at the cemetery before the procession sets off from the chapel. You can also watch further along the route if you would rather stay in the centre.',
    price: 'Free to watch', free: true, familyFriendly: true,
    bookingNote: 'Public outdoor event. Check the organiser’s route and wrap up warmly.',
    sourceName: 'Student Union of the University of Helsinki', sourceUrl: 'https://hyy.fi/en/event/students-independence-day-torchlight-procession-2026/',
    travel: 'HSL runs Sunday timetables on Independence Day. Check the Journey Planner for your chosen viewing spot.',
  }),
  listing({
    slug: 'helsinki-lucia-procession-2026', title: 'Lucia Day procession', category: 'Arts & culture',
    startDate: '2026-12-13', dateLabel: 'Sunday 13 December', timeLabel: 'Procession shortly after 18:00',
    location: 'Senate Square and central Helsinki', address: 'Senaatintori, Helsinki', district: 'Kruununhaka', coordinates: { latitude: 60.1694, longitude: 24.9529 },
    blurb: 'See Lucia lead a candlelit procession through the city after the cathedral ceremony.',
    description: 'Lucia is an important tradition for many Swedish-speaking Finns. The cathedral is sold out. Watch the coronation at 17:00 on the Senate Square screen or Yle Areena. Trams 2, 3, 4, 5T and 7 divert from 17:00 to 19:00. The outdoor procession that follows is free to watch.',
    price: 'Free to watch; cathedral sold out', free: true, familyFriendly: true,
    bookingNote: 'No ticket for the procession. Folkhälsan suggests Pohjoisesplanadi for a bit more room.',
    sourceName: 'Folkhälsan', sourceUrl: 'https://www.folkhalsan.fi/fi/uutisia/2026/november/suomen-lucia-2026',
    travel: 'Walk from University of Helsinki metro station and allow extra time around Senate Square.',
  }),
  listing({
    slug: 'vanhan-joulutori-2026', title: 'Vanhan Joulutori Christmas Market', category: 'Food & markets',
    startDate: '2026-12-15', endDate: '2026-12-22', dateLabel: '15 to 22 December', timeLabel: 'Sun–Thu 11:00–19:00 · Fri–Sat 11:00–20:00',
    location: 'Old Student House', address: 'Mannerheimintie 3, Helsinki', district: 'City centre', coordinates: { latitude: 60.1692, longitude: 24.9417 },
    blurb: 'Browse ceramics, jewellery, design and festive treats indoors at the Old Student House.',
    description: 'A handy stop for gift shopping when it is wet or windy outside. There are stalls across two floors, with an accessible entrance on the Kaivopiha side.',
    price: 'Free entry; purchases extra', free: true, familyFriendly: true,
    bookingNote: 'No entry ticket. Check the market’s access information if bringing a stroller.',
    sourceName: 'Vanhan Joulutori', sourceUrl: 'https://www.vanhanjoulutori.fi/in-english/',
    travel: 'The Old Student House is a short walk from Helsinki Central Station.',
  }),
  listing({
    slug: 'teurastamo-christmas-market-2026', title: 'Teurastamo Christmas Market', category: 'Food & markets',
    startDate: '2026-12-19', endDate: '2026-12-20', dateLabel: 'Saturday 19 and Sunday 20 December', timeLabel: '11:00–18:00 both days',
    location: 'Teurastamo', address: 'Työpajankatu 2, Helsinki', district: 'Kalasatama', coordinates: { latitude: 60.1908, longitude: 24.9713 },
    blurb: 'Shop from local makers and pick up something good to eat at the old abattoir courtyard.',
    description: 'A neighbourhood alternative to the big city-centre markets, with stalls indoors and out. It is an easy one to pair with a bite to eat in Kalasatama.',
    price: 'Free entry; purchases extra', free: true, familyFriendly: true,
    bookingNote: 'No entry ticket. Check the organiser’s programme before going.',
    sourceName: 'Teurastamo', sourceUrl: 'https://teurastamo.com/teurastamon-perinteiset-joulumarkkinat-19-20-12-2026/',
    travel: 'Walk from Kalasatama metro station or plan to the Teurastamo area bus stops.',
  }),
  listing({
    slug: 'lux-helsinki-2026-2027', title: 'Lux Helsinki light art festival', category: 'Arts & culture',
    startDate: '2026-12-30', endDate: '2027-01-06', dateLabel: '30 December to 6 January', timeLabel: 'Evenings; check installation hours and route',
    location: 'Multiple sites in central Helsinki', address: 'Senate Square and other venues, Helsinki', district: 'City centre',
    blurb: 'Take an evening walk through Helsinki and see familiar buildings in a different light.',
    description: 'This edition starts before New Year and runs into January. You do not have to see everything in one go: pick a few installations near each other and build a manageable walk around them.',
    price: 'Free main programme', free: true, familyFriendly: true,
    bookingNote: 'Check the official route, installation hours and any separately organised activities.',
    sourceName: 'Lux Helsinki', sourceUrl: 'https://luxhelsinki.fi/en/',
    travel: 'Choose your start and finish from the festival map. Check HSL for holiday timetables.',
  }),
  listing({
    slug: 'helsinki-new-year-kansalaistori-2026', title: 'Helsinki’s New Year celebrations', category: 'Community & free',
    startDate: '2026-12-31', dateLabel: 'Thursday 31 December', timeLabel: 'Family programme early evening; concert later',
    location: 'Kansalaistori Square', address: 'Kansalaistori, Helsinki', district: 'Töölönlahti', coordinates: { latitude: 60.1736, longitude: 24.9367 },
    blurb: 'Celebrate New Year between Oodi and Musiikkitalo, with a family programme before the city’s evening concert.',
    description: 'Come earlier if you are bringing children or would rather be home before midnight. Both parts of the city celebration are free. The organiser is publishing the programme in December, so check the 2026 page for the latest timings.',
    price: 'Free entry', free: true, familyFriendly: true,
    bookingNote: 'Outdoor public event. Check the organiser’s current programme and plan the journey home before setting out.',
    sourceName: 'Helsinki Events Foundation', sourceUrl: 'https://helsinginuusivuosi.fi/en/',
    travel: 'Kansalaistori is a short walk from Central Station. HSL lists extra New Year night services and later Metro and Ring Rail Line trains.',
  }),
]

const aurora = {
  location: 'Aurora Children’s Cultural Centre, Taidetalo',
  address: 'Järvenperäntie 1–3, Espoo', district: 'Järvenperä, Espoo',
  timeLabel: '17:00–19:00', price: 'Free', free: true, familyFriendly: true,
  ageNote: 'All ages with an adult. Instructions in English aren’t guaranteed.',
  bookingNote: 'Free drop-in with your own adult. No advance booking needed.',
  travel: 'Plan for Järvenperäntie 1–3 in Espoo. Look for Taidetalo when you arrive.',
  sourceName: 'City of Espoo',
} as const

const holidayPicks = [
  listing({
    ...aurora, slug: 'aurora-wreath-workshop-2026', category: 'Community & free',
    title: 'Make a Christmas wreath at Aurora', startDate: '2026-12-15', dateLabel: '15 December',
    blurb: 'A free after-school workshop for kids and their grown-ups in Espoo.',
    description: 'Got a bare front door and an hour to spare? Pop into Aurora’s Taidetalo and turn a willow ring and a handful of greenery into something to hang up at home. You make it together and can drop in between 17:00 and 19:00.',
    sourceUrl: 'https://www.espoo.fi/fi/tapahtumat/espooevents%3Aagqkkftruu',
  }),
  listing({
    ...aurora, slug: 'aurora-mini-elves-2026', category: 'Community & free',
    title: 'A wee tonttu for the tree', startDate: '2026-12-16', dateLabel: '16 December',
    blurb: 'Make tiny Christmas elves from acorns and wooden beads at Aurora in Espoo.',
    description: 'Make one for the tree or tie it onto someone’s present. Bring a grown-up along to Taidetalo between 17:00 and 19:00. The beads are small, so keep a hand close with the littlest makers.',
    sourceUrl: 'https://www.espoo.fi/fi/tapahtumat/espooevents%3Aagqmhledva',
  }),
  listing({
    slug: 'kamu-christmas-singalong-2026', category: 'Arts & culture',
    title: 'Christmas music quiz and singalong at KAMU', startDate: '2026-12-19', dateLabel: '19 December',
    timeLabel: '14:00–15:30', location: 'KAMU at WeeGee', address: 'Ahertajantie 5, Espoo', district: 'Tapiola, Espoo',
    blurb: 'Test your Finnish Christmas song knowledge over a cup of glögi.',
    description: 'Know the tune but still working on the words? Join Iina Johanson and Valtteri Nurmiranta for Christmas songs and trivia in Finnish. A lovely excuse to practise with a bit of musical help.',
    price: '€20 standard, €10 reduced, under 18s free', free: false, familyFriendly: true,
    ageNote: 'No age minimum listed. Best for those comfortable with a quiz in Finnish.',
    bookingNote: 'Included in WeeGee admission. No separate registration listed.',
    sourceName: 'City of Espoo', sourceUrl: 'https://www.espoo.fi/fi/tapahtumat/espooevents%3Aagrdea3hcq',
    travel: 'Use Ahertajantie 5 in the HSL Journey Planner and allow time to find KAMU inside WeeGee.',
  }),
  listing({
    slug: 'glims-christmas-alpacas-2026', category: 'Arts & culture',
    title: 'Christmas and alpacas at Glims Farmstead Museum', startDate: '2026-12-20', dateLabel: '20 December',
    timeLabel: '10:00–16:00 · Alpacas 11:00–13:00', location: 'Glims Farmstead Museum', address: 'Glimsintie 1, Espoo', district: 'Espoo',
    blurb: 'A farmyard Christmas with alpacas, live folk music and shiny tree decorations.',
    description: 'If you’ve promised the kids alpacas, here’s the bit to screenshot: 11:00 to 13:00. The museum is open longer, but that’s when they’ll be in the yard. Stay for folk music at noon or 13:00, or come in the afternoon to make foil decorations from 13:30 to 15:30.',
    price: '€6 standard, €3 reduced, under 18s free', free: false, familyFriendly: true,
    ageNote: 'Whole family. Finnish, Swedish and English listed, but individual activities may vary.',
    bookingNote: 'Museum admission. No advance booking listed. Programme subject to change.',
    sourceName: 'Glims Farmstead Museum', sourceUrl: 'https://www.espoo.fi/fi/tapahtumat/espooevents%3Aagqwpmzuqq',
    travel: 'Plan for Glimsintie 1, Espoo. Check Sunday connections for the return trip too.',
  }),
].map(event => ({ ...event, lastChecked: '15 December 2026' }))

export const decemberCalendarEvents = [
  ...holidayPicks,
  ...jouluCalendarEvents,
  listing({
    ...iceHall, slug: 'hifk-kookoo-december-2026', title: 'HIFK vs KooKoo: charity night at Nordis', category: 'Sports & outdoors',
    startDate: '2026-12-04', dateLabel: 'Friday 4 December', timeLabel: '19:30',
    blurb: 'Catch a Liiga game in Töölö as HIFK hosts KooKoo on its Sylva charity match night.',
    description: 'Never been to Finnish ice hockey? Nordis is a good place to start. Get there early enough to find your seats and soak up the noise before the puck drops.',
    price: 'Ticketed; price varies by seat', free: false, familyFriendly: true,
    bookingNote: 'Choose seats and check current prices on HIFK’s linked ticket page.',
    sourceName: 'HIFK', sourceUrl: 'https://hifk.fi/ottelut/2026-12-04-193000-hifk-kookoo/',
    offerUrl: 'https://www.ticketmaster.fi/event/hifk-kookoo-entradas/1491957586',
    travel: 'Plan to Helsingin jäähalli and allow time for crowds around the rink.',
  }),
  listing({
    slug: 'swinging-christmas-musiikkitalo-2026', title: 'Swinging Christmas at Musiikkitalo', category: 'Music & nightlife',
    startDate: '2026-12-13', dateLabel: 'Sunday 13 December', timeLabel: '17:00',
    location: 'Musiikkitalo, Black Box', address: 'Mannerheimintie 13 A, Helsinki', district: 'Töölönlahti', coordinates: { latitude: 60.1736, longitude: 24.9349 },
    blurb: 'Hear young jazz musicians from the Sibelius Academy play a free Christmas concert in the Black Box.',
    description: 'An indoor Sunday option for anyone in the mood for festive music without another market. Musiikkitalo lists an estimated running time of two and a half hours.',
    price: 'Free entry', free: true, familyFriendly: false,
    bookingNote: 'The venue lists free admission. Check the event page for any updates before setting out.',
    sourceName: 'Musiikkitalo', sourceUrl: 'https://musiikkitalo.fi/konsertit-ja-tapahtumat/sibis-jazz-youngsters-swinging-christmas-13-12-2026-2',
    travel: 'Musiikkitalo is near Central Station and the Kansallismuseo tram stops.',
  }),
  listing({
    ...tavastia, slug: 'don-johnson-big-band-tavastia-christmas-2026', title: 'Don Johnson Big Band Christmas special', category: 'Music & nightlife',
    startDate: '2026-12-16', dateLabel: 'Wednesday 16 December', timeLabel: 'Doors 19:00 · show 20:30',
    blurb: 'A midweek Tavastia gig with Don Johnson Big Band favourites and newer material.',
    description: 'Put this one on your list if the December soundtrack has been all carols and you fancy a night of Finnish hip-hop instead.',
    price: '€30 advance / €33 door; €4 cloakroom', offerPrice: 30, free: false, familyFriendly: false, ageNote: '18+',
    bookingNote: 'Use Tavastia’s ticket link to check availability. Door tickets are subject to availability.',
    sourceName: 'Tavastia', sourceUrl: 'https://tavastiaklubi.fi/events/2026-12-16/don-johnson-big-band-x-mas-special-2026/120573/',
    travel: 'Tavastia is just off the Kamppi transport hub. Check the last service home before the gig.',
  }),
  listing({
    ...iceHall, slug: 'hifk-lukko-christmas-2026', title: 'HIFK vs Lukko: Christmas hockey', category: 'Sports & outdoors',
    startDate: '2026-12-18', dateLabel: 'Friday 18 December', timeLabel: '18:30',
    blurb: 'Spend the Friday before Christmas watching HIFK take on Lukko in a festive home game.',
    description: 'The club has billed this fixture as a Christmas match. It is a good alternative to another market, especially if you have been meaning to see a live game.',
    price: 'Ticketed; price varies by seat', free: false, familyFriendly: true,
    bookingNote: 'Choose seats through HIFK’s ticket link. Friday doors open 90 minutes before the match.',
    sourceName: 'HIFK', sourceUrl: 'https://hifk.fi/ottelut/2026-12-18-183000-hifk-lukko/',
    travel: 'Plan to Helsingin jäähalli and allow time for crowds around the rink.',
  }),
  listing({
    ...tavastia, slug: 'asa-tavastia-december-2026', title: 'Asa at Tavastia', category: 'Music & nightlife',
    startDate: '2026-12-29', dateLabel: 'Tuesday 29 December', timeLabel: 'Doors 19:00',
    blurb: 'Finnish rapper Asa brings a live band to Kamppi for the 20th anniversary of Terveisiä kaaoksesta.',
    description: 'If the days between Christmas and New Year start to blur together, here is a proper night out. Expect Finnish-language rap with a band that includes keys, accordion and trombone.',
    price: '€27.50 advance / €30 door; €4 cloakroom', offerPrice: 27.5, free: false, familyFriendly: false, ageNote: '18+',
    bookingNote: 'Check the venue’s ticket link before travelling. Advance purchase is the safer option.',
    sourceName: 'Tavastia', sourceUrl: 'https://tavastiaklubi.fi/en/event/121190/',
    travel: 'Use Kamppi station and check the HSL Journey Planner for holiday-period services home.',
  }),
]
