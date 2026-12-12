export const finnishYearReviewed = '2026-12-01'
export const finnishYearImage = '/images/heroes/finnish-year.webp'

const holidays = { label: 'InfoFinland: Finnish public holidays', url: 'https://infofinland.fi/en/information-about-finland/finnish-holidays' }
const almanac = { label: 'University of Helsinki Almanac Office: flag days in 2027', url: 'https://almanakka.helsinki.fi/en/en/flag-days-and-holidays/flag-days-in-2027' }
const daysOff = { label: 'University of Helsinki Almanac Office: days off in 2027 (Finnish)', url: 'https://almanakka.helsinki.fi/ajankohtaista/arkivapaat-2027' }
const traditions = { label: 'Finland Promotion Board: Living in Finland', url: 'https://toolbox.finland.fi/wp-content/uploads/sites/2/2016/10/en_finfo_living_24mags.pdf' }
const transport = { label: 'HSL: holiday timetables', url: 'https://www.hsl.fi/en/travelling/bank-holidays-and-changes-to-public-transport-services' }

type Celebration = {
  slug: string; name: string; english: string; date: string; status: string; summary: string; alt: string;
  sections: { title: string; body: string }[]; sources: { label: string; url: string }[];
}

export const celebrations: Celebration[] = [
  {
    slug: 'uusivuosi', name: 'Uusivuosi', english: 'New Year', date: '31 December 2026 & 1 January 2027', status: '1 January is a public holiday',
    summary: 'A little sparkle in the middle of winter, with gatherings, midnight celebrations and a quiet start to January.', alt: 'Two glasses of sparkling drink beside a snowy window on New Year’s Eve',
    sections: [
      { title: 'Welcoming another year', body: 'New Year’s Eve (uudenvuodenaatto) is when many people get together with friends, watch celebrations and count down to midnight. The following day is uudenvuodenpäivä, a public holiday and a good excuse for a slower morning.' },
      { title: 'What’s on the table?', body: 'You may come across potato salad and sausages at a relaxed Finnish New Year gathering, along with sparkling drinks. There is no need for an elaborate meal; a few snacks and good company are plenty.' },
      { title: 'Something to do together', body: 'Look for your city’s public celebration if you fancy being part of the atmosphere. Helsinki has announced a free family programme and evening concert at Kansalaistori on 31 December 2026. You can also explore the Lux Helsinki light festival from 30 December to 6 January. Both are lovely ways to brighten up the darkest weeks of the year.' },
      { title: 'A little practical planning', body: 'New Year’s Day can have reduced opening hours and special public transport timetables. If you have a pet that finds celebrations noisy, make a plan for a quiet evening inside. Public celebrations and light art are good alternatives to private fireworks. Check the organiser’s programme before leaving.' },
    ], sources: [holidays, traditions, transport, { label: 'City of Helsinki: winter celebrations 2026–27', url: 'https://www.hel.fi/en/news/helsinki-in-winter-invites-you-to-enjoy-yourself-from-holiday-markets-to-new-years-celebrations' }],
  },
  {
    slug: 'runebergin-paiva', name: 'Runebergin päivä', english: 'Runeberg Day', date: '5 February 2027', status: 'Customary flag day, not a public holiday',
    summary: 'Meet Finland’s national poet and the little almond cake that makes February a bit sweeter.', alt: 'Runeberg tortes topped with raspberry jam and an icing ring beside coffee',
    sections: [
      { title: 'Who was Runeberg?', body: 'Johan Ludvig Runeberg was a nineteenth-century poet who wrote in Swedish. His poetry became an important part of Finnish national identity; the words of Maamme, Finland’s national anthem, come from his work. His birthday is marked on 5 February.' },
      { title: 'The cake everyone looks for', body: 'Runebergintorttu is a small, often almond-flavoured cake with a round of icing and raspberry jam on top. The tradition is associated with Fredrika Runeberg, an author in her own right. Bakeries and cafés usually feature the cakes around the beginning of February.' },
      { title: 'A little way to join in', body: 'Pick one up with your afternoon coffee, or try making the cakes at home. If you enjoy literature and history, Porvoo is a particularly fitting day-trip idea for learning about the Runebergs and seeing the old town. Check museum opening hours before travelling.' },
      { title: 'Will anything close?', body: 'Runeberg Day is a customary flag day rather than a public holiday. Ordinary weekday arrangements generally continue. You might notice Finnish flags flying, even though it is still a normal school or working day.' },
    ], sources: [almanac, { label: 'thisisFINLAND: J. L. Runeberg and his legacy', url: 'https://finland.fi/arts-culture/runeberg-a-patriotic-rapper-of-the-19th-century/' }],
  },
  {
    slug: 'laskiainen', name: 'Laskiainen', english: 'Shrovetide', date: '7 & 9 February 2027', status: 'Celebration, not a public holiday',
    summary: 'Sledging, snowy afternoons, pea soup and generously filled cream buns before the arrival of Lent.', alt: 'Finnish cream-filled Shrovetide buns with raspberry jam and icing sugar',
    sections: [
      { title: 'A winter tradition', body: 'Laskiainen falls in the lead-up to Lent in the Christian calendar. In Finland, the traditional celebrations take place on Shrove Sunday and Shrove Tuesday, which fall on 7 and 9 February in 2027. It is also a wonderful excuse to enjoy what is left of winter.' },
      { title: 'Jam or almond paste?', body: 'The laskiaispulla is a cardamom bun filled with whipped cream and either jam or almond paste. People have their favourites, so trying both is a perfectly reasonable bit of research. Pea soup is another food traditionally associated with Laskiainen.' },
      { title: 'Out in the snow', body: 'Sliding down a snowy hill on a sledge is a familiar part of the celebrations. If there is enough snow, take the kids along to a suitable local sledging hill, or look for a family event in your neighbourhood. A café stop afterwards is a lovely way to finish the day.' },
      { title: 'Good to know', body: 'Neither day is a general public holiday. Snow and ice conditions vary, especially in southern Finland, so choose an appropriate hill away from traffic and check local guidance. If the weather does not cooperate, a bun and a cup of coffee still count.' },
    ], sources: [traditions, { label: 'thisisFINLAND: Finnish seasonal treats', url: 'https://finland.fi/arts-culture/runeberg-a-patriotic-rapper-of-the-19th-century/' }],
  },
  {
    slug: 'paasiainen', name: 'Pääsiäinen', english: 'Easter', date: '26–29 March 2027', status: 'Good Friday, Easter Sunday & Monday are public holidays',
    summary: 'A long spring weekend, colourful willow branches, little Easter witches and a chance to try mämmi.', alt: 'Decorated pussy willow branches and colourful Easter eggs on a Nordic kitchen table',
    sections: [
      { title: 'When Easter comes around', body: 'Easter is a Christian holiday celebrating the resurrection of Jesus. It also brings a welcome break as spring begins to arrive. In 2027, Good Friday is 26 March, Easter Sunday is 28 March and Easter Monday is 29 March.' },
      { title: 'Little witches at the door', body: 'A lovely Finnish custom called virpominen involves children dressing up and offering decorated willow branches in exchange for a small treat, commonly on Palm Sunday. Traditions differ by region; in some western areas, Easter witches visit on Easter Saturday instead. You can take part if you wish, but there is no obligation.' },
      { title: 'A taste of Easter', body: 'You may see lamb, chocolate eggs and pasha, a rich dairy dessert. Mämmi, a dark rye-based dessert often served with cream or milk, is an especially Finnish Easter staple. Try a small portion if you are curious; its distinctive flavour is part of the experience.' },
      { title: 'A family weekend', body: 'Decorating eggs, making feathered willow branches or growing a little pot of Easter grass at home are easy ways to join in. Check local museum and cultural centre programmes for seasonal workshops. Shops, services and transport can have different hours across the long weekend, so plan errands a little ahead.' },
    ], sources: [holidays, traditions, daysOff, transport],
  },
  {
    slug: 'vappu', name: 'Vappu', english: 'May Day', date: '30 April & 1 May 2027', status: '1 May is a public holiday',
    summary: 'Student caps, balloons, sima and picnics as Finland celebrates spring and workers together.', alt: 'A Finnish student cap, sima, doughnuts and streamers on a spring picnic blanket',
    sections: [
      { title: 'A rather different May Day', body: 'Vappu brings together a spring celebration, the labour movement and student traditions. It starts on the evening of 30 April and carries on into 1 May, when the country marks Finnish Labour Day. In Helsinki the city often feels particularly lively, with white student caps and colourful decorations everywhere.' },
      { title: 'What are all those white caps?', body: 'The white cap is associated with completing the Finnish matriculation examination. People often wear their old caps at Vappu, years after graduating. Overalls in different colours are a familiar sight among university students too. You do not need either to join in.' },
      { title: 'Pack something tasty', body: 'A glass of sima, a sweet fermented lemon drink, goes wonderfully with a munkki (doughnut) or tippaleipä, a crisp funnel-cake-like treat. A picnic on 1 May is a popular way of spending the day if the weather permits. Check the label on sima if you need an alcohol-free option.' },
      { title: 'Make a little plan', body: 'Watch for the traditional student celebrations and the Havis Amanda statue capping in Helsinki. The precise location and arrangements can change, so check the current city programme. On 1 May bring layers and a picnic blanket if you are heading outdoors, and allow time for crowded public transport.' },
    ], sources: [holidays, traditions, almanac, transport, { label: 'City of Helsinki: events and hobbies', url: 'https://www.hel.fi/en/culture-and-leisure/events-and-hobbies' }],
  },
  {
    slug: 'juhannus', name: 'Juhannus', english: 'Midsummer', date: '25–26 June 2027', status: '26 June is a public holiday; many have the eve off',
    summary: 'Long summer evenings, lakeside cottages, saunas and time spent with people you love.', alt: 'A wooden cottage and jetty beside a tranquil Finnish lake in summer evening light',
    sections: [
      { title: 'The height of summer', body: 'Juhannus celebrates the long days around the summer solstice, with older seasonal customs and the Christian feast of Saint John. In Finland, Midsummer Day falls on a Saturday between 20 and 26 June. In 2027 the eve is Friday 25 June and the day itself is Saturday 26 June.' },
      { title: 'Why does the city go quiet?', body: 'Many people leave town to spend the weekend at a mökki, a summer cottage, often by a lake or the sea. Saunas, good food, swimming and simply enjoying the long evening light are common ways to spend the holiday. In some Swedish-speaking coastal areas, decorated Midsummer poles are traditional too.' },
      { title: 'Something tasty and something outdoors', body: 'New potatoes, fish, sausages and strawberries are lovely summer favourites. If you are staying in Helsinki, look for a public Midsummer celebration, pack a picnic or find a pleasant spot by the water. Not having a cottage certainly does not mean you have to miss out.' },
      { title: 'Plan for the quieter weekend', body: 'Book accommodation and longer journeys ahead if you are travelling. Shops and public services may have shorter hours, especially on the eve. Bonfires are part of the tradition in some places, but public events may cancel them because of weather or fire warnings. Always follow official local guidance and enjoy organised displays from a safe distance.' },
    ], sources: [holidays, almanac, daysOff, transport, { label: 'thisisFINLAND: enjoying Midsummer the Finnish way', url: 'https://finland.fi/life-society/enjoying-midsummer-the-finnish-way/' }],
  },
  {
    slug: 'pyhainpaiva', name: 'Pyhäinpäivä', english: 'All Saints’ Day', date: '6 November 2027', status: 'Public holiday',
    summary: 'A quiet moment of remembrance as candles light up cemeteries across Finland.', alt: 'Glowing remembrance lanterns among autumn leaves in a peaceful cemetery',
    sections: [
      { title: 'A day to remember', body: 'All Saints’ Day is a Christian observance and a public holiday in Finland. It takes place on the Saturday between 31 October and 6 November, falling on 6 November in 2027. Many people use the day to remember loved ones who have died, whether or not they are religious.' },
      { title: 'The candle tradition', body: 'People frequently visit cemeteries and leave candles at graves. As darkness arrives early, the little lights can create a lovely, reflective atmosphere. If you live far from family graves, lighting a candle safely at home can be a meaningful way to remember someone.' },
      { title: 'All Saints’ Day is not Halloween', body: 'Although both occur around the same time, their atmosphere is quite different. Halloween parties and costumes may be part of the autumn calendar, but the Finnish All Saints’ tradition is generally quiet. If visiting a cemetery, be considerate of people who are there to remember loved ones.' },
      { title: 'What to expect', body: 'Check the opening hours of shops, services and transport if you are making plans. Church communities may hold services; you can find details through your local parish. There is no expectation that everyone observes the holiday in the same way.' },
    ], sources: [holidays, daysOff, transport, { label: 'thisisFINLAND: Finnish remembrance and cemetery candles', url: 'https://finland.fi/christmas/christmas-eve-in-a-candlelit-cemetery/' }],
  },
  {
    slug: 'itsenaisyyspaiva', name: 'Itsenäisyyspäivä', english: 'Independence Day', date: '6 December 2027', status: 'Public holiday and official flag day',
    summary: 'Two candles in the window, Finnish flags and a chance to understand the history behind a very special day.', alt: 'Two lit candles and a small Finnish flag on a winter windowsill',
    sections: [
      { title: 'What Finland is celebrating', body: 'Finland declared independence on 6 December 1917, after more than a century as an autonomous grand duchy within the Russian Empire. Independence Day is a chance to reflect on the country’s history, including the sacrifices made to protect its independence.' },
      { title: 'A quiet kind of celebration', body: 'You will see Finnish flags flying and may notice two lit candles in windows. Remembrance ceremonies and visits to cemeteries form part of the day for many people. The President’s Independence Day reception, Linnanjuhlat, is also a familiar television tradition, with viewers at home following the arrivals and the evening’s festivities.' },
      { title: 'Joining in as a newcomer', body: 'You are welcome to learn about Finland’s history and mark the occasion in your own way. Watch the reception, read about Finland’s road to independence or look for a public ceremony in your area. It is often an occasion for reflection and time together rather than a big street party.' },
      { title: 'Before you head out', body: 'Independence Day is a public holiday. Check local opening hours and public transport timetables, especially if ceremonies or processions affect city-centre routes. The Joulu guide also includes December activities and practical information for Helsinki.' },
    ], sources: [holidays, almanac, traditions, transport],
  },
]

export const celebrationHref = (slug: string) => slug === 'joulu' ? '/joulu/' : `/finnish-year/${slug}/`
export const celebrationImage = (slug: string) => `/images/heroes/finnish-year-${slug}.webp`

export const christmas = { slug: 'joulu', name: 'Joulu', english: 'Christmas', date: '24–26 December 2026', status: '25 & 26 December are public holidays', summary: 'Christmas markets, festive food, family traditions and a little help making the most of December.', alt: 'A festive Finnish table with glögi, pastries and candles' }
export const finnishYearCards = [...celebrations, christmas]
