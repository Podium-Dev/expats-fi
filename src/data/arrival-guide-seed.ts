// One-time import only. Published copy and placements live in Payload.
export const arrivalSeed = [
  {
    slug: 'guide-moving-to-finland-international-movers',
    title: 'International movers to Finland',
    description:
      'Compare international moving companies, check Finnish customs steps and build an itemised quote request you can send to each mover.',
    intro:
      '<h2>Which part of the move do you need help with?</h2><p><strong>A few boxes.</strong> Measure and weigh each box before asking about shared loads. Ask whether you’ll collect from a terminal or someone will carry them upstairs. A desk you can replace locally may be the difference between a parcel shipment and a furniture move.</p><p><strong>A whole home.</strong> Ask for a video or in-person survey. Give each company the same list, photographs of access at both ends and a delivery window. If your new building has a small lift, measure its door as well as the cabin.</p><p><strong>Already in Finland?</strong> For a local move or end-of-lease clean, see <a href="/businesses/mik-oy/">Mik Oy in Uusimaa and Lahti</a>. For paperwork, school searches and neighbourhood help, start with <a href="/resources/guide-moving-to-finland-relocation-services/">relocation services</a>.</p>',
    providers: [
      {
        name: 'Niemi',
        focus: 'Full-service removals',
        description:
          'Niemi describes packing, door-to-door delivery, unpacking and removal of packing materials in its full-service move.',
        ask: 'Will the crew reassemble furniture, and who handles the paperwork at each end?',
        url: 'https://niemi.fi/en/request-a-quote-international-move/',
        position: 10,
        buttonLabel: 'Get a quote',
        detailsUrl: 'https://niemi.fi/en/international-moving/',
      },
      {
        name: 'Travelcargo',
        focus: 'Heavy or unusual items',
        description:
          'The quote form lets you flag a piano, heavy objects, storage and insurance. Give dimensions and access details for each awkward piece.',
        ask: 'Which items need a survey, a crate or an extra crew, and what will that add?',
        url: 'https://travelcargo.fi/en/get-a-quote/international-removals-quotation-request/',
        position: 20,
        buttonLabel: 'Get a quote',
      },
      {
        name: 'Victor Ek',
        focus: 'Part or full household',
        description:
          'Its international form distinguishes a partial load from a whole home. Storage, moving insurance, cleaning and recycling are separate choices.',
        ask: 'Can my shipment share a load, and how much flexibility would you need on dates?',
        url: 'https://www.victorek.fi/en/international-move-quotation/',
        position: 30,
        buttonLabel: 'Get a quote',
      },
    ],
    questions: [
      {
        question: 'What changes at the Finnish border?',
        html: '<p>Start with <a href="https://tulli.fi/en/individuals/moving/to-finland">Finnish Customs’ instructions for your place of departure</a>. A move from Sweden to mainland Finland follows a different route from one from Norway or Great Britain. For a move from outside the EU, plan for a declaration even if you expect relief from duties. Check Åland and special tax territories separately.</p><p>Agree who files the <a href="https://tulli.fi/en/individuals/moving/how-to-declare-removal-goods">removal goods declaration</a>, which documents they need and who pays storage while it clears. Flag vehicles, restricted items and any shipment due to arrive before you do.</p>',
      },
      {
        question: 'What if the truck gets there before my keys?',
        html: '<p>Ask for a price per storage day, both warehouse handling fees and redelivery. A week of storage at an illustrative €15 a day plus €90 redelivery adds €195 before handling. Ask whether your cover continues in storage.</p>',
      },
      {
        question: 'How do I compare damage cover?',
        html: '<p>Ask what the carrier covers as standard, what separate insurance costs, how fragile items you pack yourself are treated and what evidence a claim needs. Photograph valuable items, list serial numbers separately and keep the reporting deadline with the quote.</p>',
      },
      {
        question: 'What goes in my own bag?',
        html: '<p>Keep travel documents, keys, essential medication and the delivery contact with you. Number each box and mark the first one to open. Count the boxes on arrival and note damage or missing items on the delivery record before the crew leaves.</p>',
      },
    ],
    arrival: {
      glossaryLabel: 'On the quote',
      glossaryTitle: 'Words to look for',
      words: [
        {
          finnish: 'muuttotarjous',
          english: 'moving quote',
        },
        {
          finnish: 'muuttolaatikko',
          english: 'moving box',
        },
        {
          finnish: 'hissi',
          english: 'lift',
        },
        {
          finnish: 'varastointi',
          english: 'storage',
        },
      ],
      providersTitle: 'International moving companies serving Finland',
      providersIntro:
        'Send the same inventory to each mover. Confirm the route, delivery window and exclusions directly.',
      checkedAt: '2026-12-25T10:00:00.000Z',
      calculatorTitle: 'Which quote costs less?',
      requestTitle: 'Build a moving inventory',
      requestText:
        'Please confirm your volume estimate, survey method, transport mode, collection window and earliest and latest delivery. Who will carry the items into the flat?\n\nPlease itemise packing, loading, transit, customs handling, access charges, storage, unpacking, insurance, applicable taxes and exclusions. What changes if the shipment is delayed or larger than estimated?\n\nPlease include the quote expiry date, cancellation policy, liability limits and how to make a damage claim.',
      checksTitle: 'Before collection day',
      nextTitle: 'Where will you sleep while the boxes are in transit?',
      links: [
        {
          label: 'Compare furnished stays in Helsinki',
          href: '/resources/guide-housing-furnished-apartments-in-finland/',
        },
        {
          label: 'Budget for your first payday',
          href: '/start-here/moving-to-finland-cost-calculator/#calculator',
        },
        {
          label: 'Check storage terms',
          href: '/resources/guide-moving-to-finland-storage-warehousing/',
        },
      ],
    },
  },
  {
    slug: 'guide-housing-furnished-apartments-in-finland',
    title: 'Furnished apartments in Helsinki',
    description:
      'Compare furnished accommodation providers in Helsinki. Work out the cost of 30 nights, the deposit and what you’ll pay before you get the keys.',
    intro:
      '<h2>Start with the night you arrive</h2><p>Imagine two adults landing in Helsinki on 1 February 2027, checking out on 3 March. That’s 30 nights across two calendar months. Ask for the full cost for those dates. A calendar-month price alone leaves the March nights unresolved.</p><p><strong>Check the bed and the key.</strong> Ask for the exact bed setup, bedding, towels and kitchen equipment. If your flight lands at 23.00, find out when the door code arrives and who can help if it fails. Check whether verification works with the ID you already have.</p><p><strong>Test tomorrow morning.</strong> Put the street and your workplace or school into the <a href="https://reittiopas.hsl.fi/en">HSL journey planner</a> for your actual start time. Compare a <a href="/areas/kallio-and-hakaniemi/">Hakaniemi</a> studio with a <a href="/areas/toolo/">Töölö</a> apartment including the walk to the stop and any transfers.</p>',
    providers: [
      {
        name: 'Comodo',
        focus: 'An equipped apartment',
        description:
          'Comodo lists kitchenware, electricity, water, internet and linen. Some listings display a nightly price and others ask for a quote.',
        ask: 'What is the total for my dates, including final cleaning? What notice do you need if my lease starts early?',
        url: 'https://comodo.fi/en/furnished-apartments',
        position: 10,
        buttonLabel: 'Check stays',
      },
      {
        name: 'Noli Studios',
        focus: 'A studio with shared facilities',
        description:
          'Noli divides stays at 28 nights. Its longer stays offer light or full furnishing and fortnightly cleaning. Parking and storage are extras.',
        ask: 'Is this the fully furnished option? Will shortening my stay change the nightly rate?',
        url: 'https://nolistudios.com/booking/',
        position: 20,
        buttonLabel: 'Check stays',
      },
      {
        name: 'WeHost',
        focus: 'Monthly rentals',
        description:
          'The Helsinki listings show monthly prices. WeHost says electricity, water, internet, linen and towels are included. Check the individual property terms.',
        ask: 'Will you accept these exact dates? Does the displayed price include all taxes applicable to this length of stay?',
        url: 'https://www.wehostfinland.com/available-apartments',
        position: 30,
        buttonLabel: 'Check stays',
      },
    ],
    questions: [
      {
        question: 'Is this accommodation or a residential lease?',
        html: '<p>Ask what kind of agreement you’ll sign and who provides the accommodation. Read the cancellation, notice, damage and deposit terms for that specific agreement. For a residential tenancy, start with <a href="https://infofinland.fi/en/housing/rental-home/tenancy-agreement">InfoFinland’s tenancy guide</a> and <a href="https://www.kkv.fi/en/consumer-affairs/housing/rental-apartments/security-deposit-for-a-rented-apartment/">KKV’s deposit guidance</a>.</p>',
      },
      {
        question: 'Can I use this address for registration?',
        html: '<p>Ask whether you can receive named post and get written confirmation of your stay. Check your own situation with <a href="https://dvv.fi/en/foreigner-registration">DVV</a> before relying on the address. Booking confirmation alone does not tell you what can be registered.</p>',
      },
      {
        question: 'What if my permanent home is ready early?',
        html: '<p>Get a written price for leaving a week early and another for staying a week longer. Ask about minimum terms, revised rates and whether an extension means moving to another unit. Compare the cost of overlap with the cost of a last-minute move.</p>',
      },
      {
        question: 'What should I record at check-in?',
        html: '<p>Verify the contracting party and payment details independently. Keep the written inventory, photograph existing marks and send a dated list of missing items on arrival. Ask how keys are returned and who signs off the condition report.</p>',
      },
    ],
    arrival: {
      glossaryLabel: 'At the viewing',
      glossaryTitle: 'Words to look for',
      words: [
        {
          finnish: 'kalustettu',
          english: 'furnished',
        },
        {
          finnish: 'vakuus',
          english: 'security deposit',
        },
        {
          finnish: 'loppusiivous',
          english: 'final cleaning',
        },
        {
          finnish: 'irtisanomisaika',
          english: 'notice period',
        },
      ],
      providersTitle: 'Where to look in Helsinki',
      providersIntro:
        'Ask each provider for the full price for your dates. Confirm availability, fees and cancellation terms directly.',
      checkedAt: '2026-12-25T10:00:00.000Z',
      calculatorTitle: 'What will you pay for your stay?',
      requestTitle: 'Ask for the full price',
      requestText:
        'Please confirm the exact address, sleeping arrangements, earliest check-in and whether keys can be collected late.\n\nPlease itemise the full price including applicable taxes, linen, utilities, internet, cleaning and any other fees. What is due now, what is due later and when is any refundable deposit released?\n\nPlease include cancellation, extension and early-departure terms, and tell me if you can provide written proof of the stay.',
      checksTitle: 'Before you pay',
      nextTitle: 'Ready for a longer lease?',
      links: [
        {
          label: 'Find a long-term rental',
          href: '/housing/finding-a-rental-home-in-finland/',
        },
        {
          label: 'Budget for your first payday',
          href: '/start-here/moving-to-finland-cost-calculator/#calculator',
        },
        {
          label: 'Get moving quotes',
          href: '/resources/guide-moving-to-finland-international-movers/',
        },
      ],
    },
  },
]
