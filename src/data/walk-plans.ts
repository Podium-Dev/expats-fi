import { hikeGuides } from './hikes'

export const walksPath = '/explore/walks-and-hikes/'
export const walksUpdated = '2026-12-16'

type WalkPlan = {
  slug: string
  title: string
  description: string
  intro: string
  distance: string
  start: string
  access: string
  steps: [string, string][]
  alternative: string
  sources: [string, string][]
}

export const walkPlans: WalkPlan[] = [
  {
    slug: 'nuuksio-haukkalampi',
    title: 'Nuuksio by bus: which Haukkalampi trail should you take?',
    description: 'Compare three Nuuksio loops, the walk from the Haukkalammentie bus stop, trail times and where to stop for lunch at Mustalampi.',
    distance: '2 km, 2.4 km or 3.9 km loops',
    start: 'Haukkalammentie 30, Espoo',
    intro: 'Fancy a forest walk with the kids? We’d pick the second-shortest loop. The shortest one has steep climbs, and there’s something rather lovely about stopping beside a pond to spot little islands of floating peat.',
    access: 'From the Haukkalammentie stop, allow about 2 km each way on top of your loop. That makes the 2.4 km family walk roughly 6.4 km on foot.',
    steps: [
      ['Where do I get off?', 'Check HSL from your front door via Espoon keskus. Visit Espoo lists buses 245 and 245A depending on the season. Check the stop name in your actual itinerary. If your mates are meeting you at Haltia, you’re at different starting points. The trail linking Haltia and Haukkalampi is 3.5 km each way.'],
      ['For a picnic: Punarinnankierros', 'Allow 30 to 60 minutes for the 2.4 km loop itself, plus lunch. At Mustalampi, take a look at those floating patches of peat. There’s a cooking shelter here too. We’d still pack something you can eat cold in case grilling is off the cards.'],
      ['For a short climb: Nahkiaispolku', 'At 2 km and under an hour, this is the shortest of these three. You trade the pond picnic for a stream and mossy spruce forest. Think steep ups and downs. If someone’s knees aren’t keen on the descent, stick with Punarinnankierros.'],
      ['For the views: Haukankierros', 'Give the 3.9 km loop 1½ to 2 hours. There are steps on the steep bits and rocky viewpoints over Haukkalampi and the Myllypuro valley. Haltia rates this one demanding. With the walk back to the same bus stop you’re looking at almost 8 km in total.'],
      ['Will we make the bus home?', 'Save a return departure and a backup before you leave. Work backwards from the stop, allowing for the walk out, a proper break and the slowest walker in your group. The times above come from Haltia and cover the loops only. In snow or ice, leave more time or shorten the day.'],
    ],
    alternative: 'lammassaari',
    sources: [['Haltia: routes, times and difficulty', 'https://haltia.com/en/hiking-in-nuuksio/trails/'], ['Visit Espoo: bus stop and approach', 'https://www.visitespoo.fi/en/visitor/see-do/nuuksio-national-park/haukkalampi-area']],
  },
  {
    slug: 'uutela',
    title: 'Uutela Forest Nature Trail: a 2 km loop in Vuosaari',
    description: 'Find the orange cones, choose a picnic spot and check the hills before taking a pushchair on Uutela’s forest trail in eastern Helsinki.',
    distance: '2 km loop',
    start: 'Uutelantie 3, Helsinki',
    intro: 'This is a good one for the kid who’s had enough of walking five minutes after you’ve left the house. Hand them the very important job of finding the next orange pinecone. There are 12 little stops along the trail to break up the walk.',
    access: 'The walk from the parking area to the trail is about 500 metres. If you come back the same way, budget for roughly 3 km altogether.',
    steps: [
      ['Where do we join the loop?', 'Head for Vuosaari by metro and check the onward walk or bus in HSL. Uutelantie is a handy meeting point. You can also join at the Nuottaniemi cooking shelter. Agree on one entrance and take a photo of the junction so you know where to leave the loop.'],
      ['Which signs do we follow?', 'Look for the orange cone symbols on the trees. The information boards introduce the plants and animals of the forest. If everyone’s still keen afterwards, make the shoreline a separate outing on your way back. The 2 km figure covers the forest circuit only.'],
      ['Can we take the buggy?', 'The surface is mostly crushed stone, but the steepest section reaches a 16% gradient. The city describes the route as suitable with reservations. There are no designated accessible parking spaces at the listed car park. For a route with passing spaces and benches, compare Lammassaari below.'],
      ['Where can we sit down for lunch?', 'Both Nuottaniemi and Niemenpaja have benches by their cooking shelters. The approach to Nuottaniemi is steep and uneven. Niemenpaja is still hilly but has smoother ground. Check the fire rules before planning a hot lunch.'],
      ['What about a winter afternoon?', 'The forest trail has no lighting or winter maintenance. If you’re leaving after lunch, check sunset before adding that extra stretch by the sea.'],
    ],
    alternative: 'lammassaari',
    sources: [['City of Helsinki: trail and accessibility details', 'https://www.hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/outdoor-recreation-areas/uutela-outdoor-recreation-area/uutela-forest-nature-trail']],
  },
  {
    slug: 'lammassaari',
    title: 'Lammassaari boardwalk: a 2.4 km walk through the reeds',
    description: 'Start at the old rapids, find the bird hide and check gradients, passing spaces and toilet access before a Lammassaari walk in Helsinki.',
    distance: '2.4 km return',
    start: 'Katariina Saksilaisen katu 13, Helsinki',
    intro: 'Take a pair of binoculars if you’ve got them. If you haven’t, take a small person who’s good at spotting things. There’s a lovely stretch here where the reeds are practically all you can see, then suddenly you’re looking out over the bay.',
    access: 'The city’s accessible route has passing spaces and benches, but also a short hill with a maximum gradient of 19%. The toilet door is tricky too.',
    steps: [
      ['Where does the 2.4 km start?', 'Use the city’s street address above for directions and meet at the Vanhankaupunginkoski footbridge by the old rapids. The city measures 1.2 km from the bridge to Lammassaari. You’ll come back the same way, so keep the walk to your stop separate.'],
      ['What if the kids get tired?', 'Make the first raised viewing deck the goal. The glass sides let you look into the reeds. There’s a second deck along the way and a bird hide and viewing platform at the island end. Turning back at either deck works beautifully if little legs have had enough.'],
      ['How wide is the boardwalk?', 'The city lists a minimum route width of 1.2 metres, with wider spots to pass another wheelchair or buggy. There’s gravel as well as timber, some bumps and a hill rising about three metres. If the slope matters to you, read the city’s detailed access notes before deciding.'],
      ['Is there an accessible toilet?', 'There are three marked accessible parking spaces. About 40 metres from the parking area there’s a dry toilet marked accessible, but the city says the door is difficult to close and lock. We wouldn’t count on it if you need independent access.'],
      ['Is the boardwalk maintained in winter?', 'No. The route is unlit too. Plan for daylight and be prepared to turn around if the boards are icy. The access notes apply to this route, not every path beyond the bird hide.'],
    ],
    alternative: 'uutela',
    sources: [['City of Helsinki: boardwalk, gradients and facilities', 'https://www.hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/outdoor-recreation-areas/pornaistenniemi-and-lammassaari/lammassaari-accessible-boardwalk-24-km']],
  },
  {
    slug: 'luukki-seven-ponds',
    title: 'Luukki: the 6 km nature trail or the 9 km Seven Ponds?',
    description: 'Start at Luukki Manor in Espoo, spot the turn at Hauklampi and plan a lakeside lunch on the longer Seven Ponds trail.',
    distance: '6 km or 9 km loop',
    start: 'Luukki Manor, Espoo',
    intro: 'You know that wee conversation you have halfway through a walk about whether everyone’s still up for the long way round? At Luukki it helps to have it before Hauklampi. That’s where the two walks part company.',
    access: 'Both routes begin together. The 6 km trail heads back around Hauklampi. For all seven ponds, follow the 9 km route towards Mustalampi.',
    steps: [
      ['Which entrance should we use?', 'Meet at the manor, even if somebody in the group has sent you a gorgeous photo of Kaitalampi. That pond comes near the end of the longer walk. Check HSL for the approach and your return before setting off. The city lists toilets in the swimming area’s sauna building near the manor, so check opening hours if you need them.'],
      ['What should we look for?', 'Follow the pinecone signs and numbered boards past Hepolampi and Kierlampi. You’ll get a few steep hills. Take a moment at Hauklampi to check the route map, how much daylight you’ve got and whether the snacks have already disappeared.'],
      ['What do we miss on the shorter walk?', 'The 6 km option loops around Hauklampi and back to the manor. Take the longer route and you’ll continue past Mustalampi and Väärälampi. After that comes a handy place for a break at Halkolampi, then Kaitalampi, the last pond.'],
      ['Can we stop for a grill?', 'Check the city map for the designated cooking shelters and read the notices at the shelter itself. Pack a lunch that works without a fire too. A thermos and a couple of decent sandwiches make for a very good plan B.'],
      ['Is this a winter walking route?', 'Neither the trails nor the cooking shelters have winter maintenance. Firewood can run out and some sections may be in ski use. Check the current signs and leave groomed ski tracks to skiers.'],
    ],
    alternative: 'nuuksio-haukkalampi',
    sources: [['City of Helsinki: Seven Ponds, trail map and services', 'https://www.hel.fi/en/culture-and-leisure/outdoor-activities-parks-and-nature-destinations/outdoor-recreation-areas/luukki-outdoor-recreation-area']],
  },
]

export function walkPath(slug: string) {
  return walksPath + slug + '/'
}

export function walkDetails(slug: string) {
  const plan = walkPlans.find(item => item.slug === slug)
  const hike = hikeGuides.find(item => item.slug === slug)
  if (!plan || !hike) return
  return { plan, hike }
}
