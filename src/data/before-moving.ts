import type { EditorialGuide } from './editorial-guide'

export const beforeMoveReviewed = '2026-12-14'
export const beforeMoveGuide: EditorialGuide = {
  slug: '15-things-to-know-before-moving-to-finland',
  number: '04',
  label: 'Before you move',
  title: '15 things to know before moving to Finland',
  summary: 'What to ask before you book flights, sign a Finnish lease or cancel your old SIM. Plus the three offices worth getting to know when you arrive.',
  goodFor: 'Anyone with a move to Finland on the cards, whether you’re coming on your own or bringing the whole crew.',
  intro: [
    'You’ve got the job. You’ve found a lovely wee flat. Your flight gets in at 8 on Friday evening. Then someone mentions the office where you collect the keys closes at four.',
    'That’s two nights in a hotel you hadn’t budgeted for. And possibly a very long weekend with a toddler, four suitcases and a houseplant.',
    'So, alongside the big questions about permits and money, here are a few smaller ones worth asking while you’ve still got time to change the plan.',
  ],
  keyFactsHeading: 'If you only make three calls this week',
  keyFacts: [
    'Ask your employer for the date of your first payday.',
    'Ask whoever hands over the keys what happens if you arrive late.',
    'Ask your bank back home how to sign in from Finland if your old number stops working.',
  ],
  sections: [
    {
      title: 'Before you book',
      paragraphs: [],
      tips: [
        ['Check which route applies to you', 'Start with Migri’s “I want to come to Finland” page. Your citizenship, how long you plan to stay and what you’re coming to do all matter. If your new colleague says the paperwork took them an afternoon, lovely. Just check you’re actually doing the same paperwork.'],
        ['Give everyone their own column', 'If you’re moving together, put one name at the top of each column and list the documents, appointments and decisions each person needs. Check the family route with Migri before promising everyone the same travel date. One job offer doesn’t answer every question about a partner’s or child’s move.'],
        ['Check certificates while you’re still near the office that issued them', 'If you need a birth or marriage certificate, ask the receiving authority which version it accepts, whether it needs translating and whether it needs legalisation. That last bit is about confirming the document is genuine. It’s a much easier errand when the office is down the road.'],
      ],
    },
    {
      title: 'Before payday',
      paragraphs: [],
      tips: [
        ['Ask when the money actually lands', '“I start on the first” and “I get paid on the first” are two very different sentences. Ask payroll which pay run you’ll make and what they need from you by the cut-off. If work is covering your flight, find out whether they book it or pay you back later.'],
        ['Count rent payments, not months', 'Put a dot on the calendar for every rent payment due before that first salary. If you arrive halfway through a month, check the exact first bill. You could owe a partial payment and the next month’s rent before you’ve seen a payslip.'],
        ['Give the deposit its own line', 'The Finnish Competition and Consumer Authority says a deposit of one to three months’ rent is common. On a €900 flat, a two-month deposit plus a full first month means €2,700 upfront. Of that, €1,800 is tied up as security. Check your lease and keep the receipt.'],
      ],
    },
    {
      title: 'Before you sign',
      paragraphs: [],
      tips: [
        ['Get the key handover in writing', 'Ask for the collection address, opening hours and a number to ring if you’re delayed. The key office and your new front door might be on opposite sides of town. If a friend is collecting for you, check what the landlord needs from you both.'],
        ['Ask what the rent actually covers', 'Send the same question about every flat you like: “What will I pay each month on top of rent, and what do I need to arrange myself?” Ask about water charges per person, electricity, internet and home insurance. A cheaper flat can lose its lead surprisingly quickly.'],
        ['Test the commute at the hour you’ll actually travel', 'If your shift starts at seven on Sunday, a journey planner set to Tuesday lunchtime isn’t much use. In the Helsinki region, put the front door and the workplace into HSL, set an arrival time and check the ticket zones. Now do the trip home after a late shift.'],
      ],
    },
    {
      title: 'Before you switch off',
      paragraphs: [],
      tips: [
        ['Give the old SIM a stay of execution', 'Before cancelling your number, check how your bank back home sends login codes. Ask your provider whether you can receive texts in Finland and what it costs. Set up a backup sign-in method while your old number still works.'],
        ['Make a little offline arrival kit', 'Save the address exactly as your host wrote it, including the staircase letter and flat number. Add the key collection details, your route and a contact number. Put a copy on the other adult’s phone too. One flat battery shouldn’t leave the whole family standing outside.'],
        ['Ask the Finnish bank two questions', '“What do I need to bring to open an account?” and “What do I need for strong electronic identification?” Those credentials can let you sign in to Finnish public services. If you’re still waiting on paperwork, tell the bank what you already have before booking a trip to the branch.'],
      ],
    },
    {
      title: 'Once you’re here',
      paragraphs: [],
      tips: [
        ['Check what’s actually registered', 'You’ve got a Finnish personal identity code. Brilliant. Now check your address and whether you have a municipality of residence, or kotikunta. These are separate details. The Digital and Population Data Services Agency, known as DVV, is the place to ask about your population records.'],
        ['Get payroll and Vero talking about the same numbers', 'Vero is the Finnish Tax Administration. Ask payroll how they get your tax card, or verokortti, and when they need it. If you’re arriving partway through the year, have your start date, expected pay and any other sources of income handy when you check your situation with Vero.'],
        ['Check Kela separately', 'A registered address doesn’t tell you which benefits you can get. Kela looks at circumstances such as whether you’re living here permanently or working here, and the rules vary by benefit. Check how to report your move and which applications you need. Leave unconfirmed payments out of your first-month budget.'],
      ],
    },
  ],
  insiderTips: [
    'Book one thing in your first week that has absolutely nothing to do with paperwork. A walk, a swim or coffee with someone local will do nicely.',
    'If a mate is moving too, send them the list and ask which bit they’ve already sorted. You might save each other a phone call.',
  ],
  resources: [
    { title: 'Choosing your route', description: 'Start with citizenship and reason for moving.', source: 'Migri', url: 'https://migri.fi/en/i-want-to-come-to-finland' },
    { title: 'Moving checklist and documents', description: 'Check the paperwork for your move.', source: 'InfoFinland', url: 'https://infofinland.fi/en/moving-to-finland/moving-to-finland-checklist' },
    { title: 'Rental deposits', description: 'What the deposit covers.', source: 'KKV', url: 'https://www.kkv.fi/en/consumer-affairs/housing/rental-apartments/security-deposit-for-a-rented-apartment/' },
    { title: 'Tickets and zones', description: 'Plan Helsinki region travel.', source: 'HSL', url: 'https://www.hsl.fi/en/tickets-and-fares' },
    { title: 'Registration in Finland', description: 'Population records.', source: 'DVV', url: 'https://dvv.fi/en/foreigner-registration' },
    { title: 'Arriving in Finland', description: 'Tax guidance.', source: 'Vero', url: 'https://www.vero.fi/en/individuals/tax-cards-and-tax-returns/arriving_in_finland/' },
    { title: 'Moving to Finland', description: 'Benefits and notification.', source: 'Kela', url: 'https://www.kela.fi/moving-to-finland' },
  ],
}
