import type { SeedNewsStory } from './news-stories'

export const rentStories: SeedNewsStory[] = [{
  slug: 'finland-rent-1000-euros-five-cities',
  title: 'How far does €1,000 in rent go in Finland?',
  standfirst: 'A two-room flat came in under €1,000 at the median in all five areas we checked. Add another room and the list gets a fair bit shorter.',
  category: 'Work & money',
  publishedAt: '2026-12-16T06:24:00.000Z',
  featured: true,
  readingMinutes: 2,
  practicalSummary: 'For homes with three or more rooms, the median rent was below €1,000 in Turku and Oulu. Check the floor plan first: 2h means two rooms, not two bedrooms.',
  html: `
    <p>You’ve found a lovely wee flat. It’s close to work, the rent’s within budget and there’s even a balcony. Two rooms, perfect. One bedroom for you and one for the kids.</p>
    <p>Then you open the floor plan. One of those rooms is the lounge.</p>
    <p>That little <strong>h</strong> in a Finnish rental listing stands for <em>huone</em>, or room. The kitchen doesn’t count. If you need two bedrooms and a living room, start by looking at 3h.</p>
    <h2>What happens to a €1,000 budget when you add a room?</h2>
    <p>We compared Statistics Finland’s median monthly rents for non-subsidised homes from July to September 2026. Here’s the figure for a two-room flat first, followed by the figure for homes with three or more rooms.</p>
    <ul>
      <li><strong>Helsinki:</strong> €950 and €1,292</li>
      <li><strong>Espoo and Kauniainen:</strong> €895 and €1,250</li>
      <li><strong>Tampere:</strong> €780 and €1,025</li>
      <li><strong>Turku:</strong> €720 and €950</li>
      <li><strong>Oulu:</strong> €665 and €849</li>
    </ul>
    <p>In Turku, that €950 gets you to the median for the larger group. In Helsinki it’s the median for a two-room flat. In Tampere, the larger group comes in just €25 over budget, so we wouldn’t cross it off the list without checking a few actual listings.</p>
    <p>These are the middle rents people paid, not asking prices for flats available today. The figures group Espoo with Kauniainen, and the 3+ category includes homes bigger than a three-room flat.</p>
    <h2>Before you book a viewing</h2>
    <p>Take two flats you’d genuinely consider. Check whether water is extra, what the trip to work costs and how you’d get home after a late shift. Saving €55 in rent feels a bit different if you spend another €40 getting there and back.</p>
    <p>We’ve put all five areas into our <a href="https://expats.fi/start-here/cost-of-living-in-finland/#city-costs">monthly cost of living calculator</a>. Pick a flat size and tap a rent to see what’s left after your bills and savings. Once you’ve found a place, swap in the actual rent and travel costs.</p>
  `,
  sources: [{ name: 'Statistics Finland: non-subsidised rents by area and room count, table 15fc', url: 'https://pxdata.stat.fi/PxWeb/pxweb/en/StatFin/StatFin__asvu/15fc.px/' }],
}]
