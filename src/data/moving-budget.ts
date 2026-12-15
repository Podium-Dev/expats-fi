import type { EditorialGuide } from './editorial-guide'

export const budgetReviewed = '2026-12-15'
export const budgetGuide: EditorialGuide = {
  slug: 'moving-to-finland-cost-calculator',
  number: '03',
  label: 'Moving budget',
  title: 'How much money do you need to move to Finland?',
  summary: 'Try our moving cost calculator. One example comes to €3,100 before payday, including a €900 rental deposit and €250 kept aside. Swap in your own figures.',
  goodFor: 'Anyone working out what needs to be in the bank before the first Finnish payslip arrives.',
  intro: [
    'You’ve found a flat for €900 a month. Lovely. Now the landlord needs a deposit, the keys aren’t available until Thursday and your first day at work is Monday. Suddenly the price of three nights with a suitcase matters quite a bit.',
    'That’s why we’d start with a calendar. Mark the day your first pay actually reaches your account, then work backwards. What needs paying between now and then? That’s a much handier number than somebody else’s monthly cost of living.',
  ],
  keyFactsHeading: 'Where does the €3,100 go?',
  keyFacts: [
    '€1,950 spent: €900 rent, €250 temporary accommodation, €300 moving costs, four weeks of groceries at €80, €60 local travel and €120 for bills and basics.',
    '€900 tied up in a rental deposit. You need the money upfront, but you may get it back when you move out.',
    '€250 left untouched for surprises. Pick an amount that makes sense for you.',
  ],
  sections: [
    {
      title: 'Start with the flat, not a national average',
      paragraphs: [
        'InfoFinland gives a broad rent range of €10 to €30 per square metre. For a 40 m² flat that works out to €400 to €1,200 a month. That’s quite a gap, and it won’t tell you what’s available near your new job. We’ve used €900 as an illustration, not a quote for a particular town.',
        'Find three places you’d actually live in. Check the move-in date, what’s included and the cost of the journey to work. A cheaper flat that’s available in three weeks might mean paying for another three weeks somewhere else.',
        'The Finnish Competition and Consumer Authority says a deposit of one to three months’ rent is common. Check your lease for the actual figure. Unpaid rent, damage or inadequate cleaning can affect what comes back. Take photos when you collect the keys and flag anything that’s already broken.',
      ],
    },
    {
      title: 'What could a month in Finland cost in 2027?',
      paragraphs: [
        'Planning a 2027 move? Here’s a sample monthly budget, not a forecast of Finnish prices. Say your rent is €900, local travel is €60 and recurring bills are €120. Groceries at €80 a week average about €347 a month (€80 × 52 ÷ 12). That’s roughly €1,427 a month for those four items.',
        'Why €347 when the calculator above uses €320? That first example covers exactly four weeks. Budget €320 every month for a year and you’ll come up four grocery shops short.',
        'Swap in a real rent quote and check what’s included. Add any childcare, insurance, medicine, phone and other costs you haven’t counted. Keep the deposit and one-off moving expenses on the arrival list, not in every month’s budget.',
      ],
    },
    {
      title: 'What if the first pay is a fortnight later?',
      paragraphs: [
        'Say payroll confirms you’ll be paid in six weeks rather than four. You’ve got another €160 of groceries in our example. If a second €900 rent payment also falls due, the amount to have ready jumps from €3,100 to €4,160. Your monthly rent hasn’t changed a cent.',
        'Try changing the calculator to six weeks and two payments. The transport and bills boxes are totals, so add any extra tickets or bills yourself. If your first rent payment is only for part of a month, enter all rent due as one combined payment and set the payment count to one.',
      ],
    },
    {
      title: 'What changes if you’re moving as a family?',
      paragraphs: [
        'You probably won’t need two kettles. You might need another bed, a bigger place or a second set of tickets. Price the household rather than doubling every number. Start with a normal week’s shopping list and check it against an online supermarket near the new place.',
        'If one parent starts work later, run a second budget covering the stretch until both salaries come in. Compare what you’ll spend during that time with the money you’ll actually have available, including the first salary. The calculator doesn’t subtract income.',
        'Coming to study instead? The University of Helsinki gives €450 to €800 a month as a typical student housing range. That’s student accommodation, not a promise of a room or a private rental price. Use the amount on your offer if you have one.',
      ],
    },
    {
      title: 'The wee expenses that sneak up on you',
      paragraphs: [
        'Ask what’s waiting behind the front door. A furnished place might still leave you shopping for sheets, a saucepan and something to cover the bedroom window on night one.',
        'If your employer is helping, ask whether they book and pay directly or reimburse you afterwards. A flight you have to pay for today still belongs in your budget if the refund won’t arrive until next month.',
      ],
      bullets: [
        'Travel and fees: include baggage, shipping, applications, translations and any extra trips for appointments.',
        'Household essentials: add insurance, water, electricity, phone costs and anything you need to buy straight away.',
        'Count only outstanding costs. If you’ve already paid for the flight, don’t count it twice.',
      ],
    },
    {
      title: 'Is this the amount I need to show Migri?',
      paragraphs: [
        'No. This is a household planning tool. A residence permit can have its own rules about income, funds and evidence. Check the Finnish Immigration Service guidance for your specific application, even if your own budget comes out lower.',
        'Before you book, get three things in writing: when you can collect the keys, how much is due before then and when you’ll be paid. Those three answers will do more for your budget than another evening scrolling through rent averages.',
      ],
    },
  ],
  insiderTips: [
    'Try the numbers for two flats with different move-in dates. Include temporary accommodation in both.',
    'Keep a copy of the lease and deposit receipt handy. You’ll thank yourself when you move out.',
  ],
  resources: [
    { title: 'Cost of living in Finland', description: 'Housing and everyday costs.', source: 'InfoFinland', url: 'https://infofinland.fi/en/settling-in-finland/cost-of-living-in-finland' },
    { title: 'Rental deposits', description: 'When a deposit can be withheld.', source: 'KKV', url: 'https://www.kkv.fi/en/consumer-affairs/housing/rental-apartments/security-deposit-for-a-rented-apartment/' },
    { title: 'Student housing and living costs', description: 'Budgeting for studies.', source: 'University of Helsinki', url: 'https://www.helsinki.fi/en/admissions-and-education/international-students/student-life-helsinki/cost-living-and-financial-matters' },
    { title: 'Permit income requirements', description: 'Check the applicable requirements.', source: 'Migri', url: 'https://migri.fi/en/income-requirement' },
  ],
}
