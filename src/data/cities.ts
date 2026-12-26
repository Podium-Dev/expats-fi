const capital = {
  transit: 'HSL',
  transport: 'https://www.hsl.fi/en',
  library: 'Helmet',
  card: 'https://helmet.finna.fi/Content/kirjastokortti-ja-lainaaminen?lng=en-gb',
  borrowing:
    'One card works in Helsinki, Espoo, Vantaa and Kauniainen. Bring your address and an accepted photo ID. Check the ID list before going to the desk.',
  waste: 'HSY waste guide',
  recycling: 'https://www.hsy.fi/en/wasteguide/',
}

export const cities = [
  {
    ...capital,
    slug: 'helsinki',
    name: 'Helsinki',
    service: 'International House Helsinki',
    url: 'https://ihhelsinki.fi/service-point/',
    advice:
      'You can see several authorities in one building. Check the desk for each task separately. A booking with one authority does not reserve a place at the next desk.',
    tip: 'If you arrive by train, check the last stretch from Helsinki Central or Pasila to your appointment. Search by street address to see which exit and stop to use.',
    health: 'Helsinki health station search',
    station: 'https://www.hel.fi/en/health-and-social-services/health-care/health-stations',
    booking:
      'Enter the street name and building number. Leave out the staircase letter and flat number. Open the station result to find the contact options.',
    sorting:
      'Unpacking a kitchen? Look up a chipped drinking glass and an empty jam jar separately before putting them in the same bin.',
  },
  {
    ...capital,
    slug: 'espoo',
    name: 'Espoo',
    service: 'Hello Espoo Info',
    url: 'https://www.espoo.fi/en/contacts/hello-espoo-info',
    advice:
      'Ask for help in English or plain Finnish. If you have a letter you cannot read, tell the adviser which language you need. Telephone interpretation is available when needed.',
    tip: 'Compare a metro commute from Matinkylä with the train from Leppävaara. Include the bus or walk from your front door and check the zones for the whole trip.',
    health: 'Western Uusimaa health centre finder',
    station: 'https://www.luvn.fi/en/services/health-services/health-stations/find-your-health-centre',
    booking:
      'Start with your new home address, even if you have only moved within Espoo. If the result is unclear, the county lists a booking number for identifying your centre.',
    sorting:
      'A new desk can arrive wrapped in several materials. Search for the cardboard box, plastic wrapping and foam padding separately.',
  },
  {
    ...capital,
    slug: 'vantaa',
    name: 'Vantaa',
    service: 'Vantaa multilingual guidance',
    url: 'https://www.vantaa.fi/en/city-and-the-decision-making/customer-service-and-advice/vantaa-multilingual-guidance',
    advice:
      'For help in Finnish, Swedish or English, check the walk-in hours. For another language, use the appointment list before you travel.',
    tip: 'Check the journey from Tikkurila or Myyrmäki at your actual shift times. For airport work, try a Sunday morning start as well as a weekday finish.',
    health: 'Vantaa and Kerava health centres',
    station: 'https://www.vakehyva.fi/en/services/errandservice/contact-info-health-centers',
    booking:
      'The service directs you to the Maisa symptom checker first. If you cannot use it, check the alternative instructions and phone details for your own health centre.',
    sorting:
      'Before moving an old mattress, search for it in the waste guide. Check where it is accepted and any charge before you arrange transport.',
  },
  {
    slug: 'tampere',
    name: 'Tampere',
    service: 'International House Tampere',
    url: 'https://www.tampere.fi/en/city-and-decision-making/organisation/international-house-tampere-multilingual-guidance',
    advice:
      'Look for the hours beside your language. You can visit during that time without booking ahead. Bring the letter or form you want to understand.',
    transit: 'Nysse',
    transport: 'https://www.nysse.fi/en/',
    tip: 'Compare tram and bus connections from Hervanta to the city centre. Try your workplace or campus entrance as the destination, especially if you need to change services.',
    health: 'Pirha health and social services centres',
    station: 'https://pirha.fi/web/english/service-locations/health-and-social-services-centres',
    booking:
      'Scroll to Tampere and find your area, such as Hervanta or Hatanpää. Each entry has its own number for care needs assessment and guidance.',
    library: 'PIKI',
    card: 'https://www.tampere.fi/en/libraries/library-card',
    borrowing:
      'Take photo ID to a PIKI library. The first card is free and works across the Pirkanmaa network. You can fill in the application before your visit.',
    waste: 'Pirkanmaan Jätehuolto sorting search',
    recycling: 'https://pjhoy.fi/en/sortingsearch/',
    sorting:
      'When you unpack, separate the protective material from the box. Search for each item in the regional household waste directory.',
  },
  {
    slug: 'turku',
    name: 'Turku',
    service: 'International House Turku',
    url: 'https://www.turku.fi/en/integration-services/multilingual-advice-and-guidance-service',
    advice:
      'For job search or education questions, use the language table to find an adviser. Check whether you need to reserve a time for that language.',
    transit: 'Föli',
    transport: 'https://www.foli.fi/en',
    tip: 'Compare the trip to Market Square with the trip to your campus or office. Check your return bus stop too, particularly for evening classes.',
    health: 'Varha assessment and advice in Turku',
    station:
      'https://www.varha.fi/en/service-channels/assessment-and-counselling-service-treatment-needs-turku-health-stations',
    booking:
      'Check that your station is named before calling. This service covers Mäntymäki, Keskusta, Runosmäki, Kirkkotie and Varissuo. Other stations can have different contact routes.',
    library: 'Vaski',
    card: 'https://www.turku.fi/en/library/borrowing-return-and-renewal',
    borrowing:
      'Bring photo ID to a Vaski library and read the borrowing terms. Ask for your PIN while you are at the desk so you can use the self-checkout.',
    waste: 'LSJH sorting instructions',
    recycling: 'https://lsjh.fi/en/',
    sorting:
      'Use the household sorting instructions to match materials to the bins in your courtyard. Share the English, Arabic, Russian or Ukrainian version with flatmates.',
  },
  {
    slug: 'oulu',
    name: 'Oulu',
    service: 'Oulu multilingual services',
    url: 'https://www.ouka.fi/en/immigrants-foreign-language-speakers',
    advice:
      'Choose International House Oulu for work, study or everyday questions. For Finnish lessons or events, follow the city’s link to Villa Victor.',
    transit: 'Oulu public transport',
    transport: 'https://www.osl.fi/en/',
    tip: 'Plan a winter alternative to cycling between Linnanmaa and the centre. Check the last bus home and how far you will walk from the stop.',
    health: 'Pohde appointment contacts in Finnish',
    station: 'https://pohde.fi/palvelut/laakarin-ja-sairaanhoitajan-vastaanotto/?area=oulu',
    booking:
      'Select Oulu and look for your district, such as Kontinkangas or Kaakkuri. “Puhelinpalvelu” means phone service and “ajanvaraus” means appointment booking.',
    library: 'OUTI',
    card: 'https://www.ouka.fi/en/visiting-library/library-faq-frequently-asked-questions',
    borrowing:
      'Adults should bring photo ID. The first card is free. Ask about the PIN for self-service hours and how to recover it if you forget it.',
    waste: 'Kiertokaari waste services',
    recycling: 'https://kiertokaari.fi/waste-management-services-in-oulu/',
    sorting:
      'For items that do not fit in the bins at home, check the waste centre’s instructions before borrowing a van. Bring a payment card for chargeable items.',
  },
]
