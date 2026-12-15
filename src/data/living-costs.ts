import type { EditorialGuide } from './editorial-guide'

export const livingCostsReviewed = '2026-12-15'
export const livingCostsGuide: EditorialGuide = {
  slug: 'cost-of-living-in-finland',
  number: '06',
  label: 'Salary and living costs',
  title: 'Cost of living in Finland: is your salary enough?',
  summary: 'Compare rent and monthly living costs in Helsinki, Espoo, Tampere, Turku and Oulu. Try your take-home pay in our calculator or explore a €40,000 salary example.',
  goodFor: 'Anyone weighing up a job offer or working out whether one income will cover the household.',
  intro: [
    'You’ve got the offer. You’ve found a lovely flat. You’ve even had a wee look at how long it takes to get from one to the other. Now, can you afford to say yes?',
    'In our example, one person spends €1,650 a month, including €900 in rent. With about €2,642 coming in after tax and contributions, that leaves €992 before savings. It’s a worked example, not a Finnish average. Try the rent from the flat you’ve actually got your eye on.',
  ],
  keyFactsHeading: 'Three numbers worth keeping separate',
  keyFacts: [
    '€3,739 was the median monthly gross pay for full-time employees in Finland in 2025, according to Statistics Finland.',
    '€2,642 is the approximate monthly take-home amount in a separate €40,000 annual pay example using Vero’s 2027 figures for Helsinki.',
    '€692 is what’s left in our sample budget after €1,650 in expenses and a €300 savings goal.',
  ],
  sections: [
    {
      title: 'What’s a good salary in Finland?',
      paragraphs: [
        'Statistics Finland puts average monthly earnings for full-time employees at €4,201 in 2025. The median was €3,739, meaning half earned less and half earned more. These are national figures before tax, across occupations. They won’t tell you what a particular employer should offer you.',
        'There’s a catch when you compare that figure with the base salary in an email. The figures include overtime pay and benefits in kind, but exclude holiday bonuses and performance bonuses. Ask what’s guaranteed for your contracted hours and what depends on doing extra shifts.',
        'A handy question for the person hiring you: “Could you walk me through a normal month’s pay without any overtime, and tell me which parts of the package are paid in cash?”',
      ],
    },
    {
      title: 'What would €40,000 a year leave me after tax in Helsinki?',
      paragraphs: [
        'About €2,642 a month on average in this particular 2027 example. Vero gives €5,076.17 in annual tax on €40,000 in pay. Employee pension and unemployment insurance contributions add another 8.04% of gross pay, or €3,216. That leaves €31,707.83 for the year. Divide by 12 and you get the figure in the calculator.',
        'Vero’s example assumes a Helsinki resident aged 17 to 64 who belongs to the Evangelical Lutheran Church, has no minor children under their guardianship, earns only wages and has a tax card from the start of the year. Automatic deductions are included.',
        'Starting in August? Don’t plan around that full-year example. Use Vero’s calculator for your own circumstances and check the other payroll deductions separately. Your tax percentage alone doesn’t tell you how much will land in your account.',
      ],
    },
    {
      title: 'How much does one person need each month?',
      paragraphs: [
        'Here’s what we put in the example: €900 rent, €350 groceries, €70 travel, €130 for utilities, phone and insurance, and €200 for other spending. We’ve assumed no car, childcare or separate health costs. Add anything you pay for yourself, including prescriptions, loan repayments and trips home.',
        'If your shopping costs €80 a week, budget about €347 a month. Multiply by 52 and divide by 12. Counting four shops a month would quietly leave four weeks of groceries out of your year.',
        'Try changing the rent to €1,250. That one change brings the amount left after savings down to roughly €342. Would you still pick that flat if you also needed a more expensive commute?',
      ],
    },
    {
      title: 'Can two people manage on one salary?',
      paragraphs: [
        'Start with the income you know you’ll have. Use the rent for a place you’d both live in, then add a second travel budget, groceries and any care costs. If your partner is looking for work, try a few months without a second salary before you commit to the lease.',
        'Run the numbers twice. First put savings at zero to see whether you can cover the bills. Then add what you’d like to put aside. There’s a big difference between being €100 short on rent and saving €200 instead of €300.',
        'Finally, check the timing. A deposit and the first month’s rent can both be due before your first payslip. Use the moving calculator for that gap so you don’t count the deposit as a monthly bill.',
      ],
    },
    {
      title: 'How much cheaper is renting in Oulu than Helsinki?',
      paragraphs: [
        'For a two-room flat, the median monthly rent was €665 in Oulu and €950 in Helsinki in July to September 2026. That’s €285 a month, or €3,420 over a year if the gap stays the same. In between were Turku at €720, Tampere at €780 and Espoo with Kauniainen at €895.',
        'That €55 difference between Helsinki and the Espoo area is worth a closer look. Say you’ve found a place that saves you €55 but getting to work costs an extra €40. You’re now talking about €15 a month. At that point we’d be looking at how much earlier we’d have to get out of bed.',
        'When you see 2h on a listing, think two rooms in total, often a living room and one bedroom. If you need two separate bedrooms, start with 3+ rooms and check the floor plan. That category also includes larger homes, so use the rent from a real listing once you have one.',
      ],
    },
  ],
  insiderTips: [
    'Compare flats using rent plus the cost of getting to work. Check whether water is charged per person.',
    'Divide the cost of an annual trip home by 12. It’s much easier to see what you can afford when that flight is in the budget.',
  ],
  resources: [
    { title: 'Full-time earnings in 2025', description: 'Median, average and what counts as earnings.', source: 'Statistics Finland', url: 'https://stat.fi/en/publication/cmfze9wqm434w07ul7yg8y08r' },
    { title: 'Tax and contribution examples', description: 'The Helsinki example used here.', source: 'Vero', url: 'https://www.vero.fi/en/individuals/tax-cards-and-tax-returns/income/earned-income/tax-rates-on-pay-pensions-and-benefits/' },
    { title: 'Estimate your tax percentage', description: 'Use your own annual income and deductions.', source: 'Vero', url: 'https://vero.fi/en/individuals/tax-cards-and-tax-returns/tax_card/tax-percentage-calculator/' },
    { title: 'Compare rents by city and flat size', description: 'Check the median rent for the number of rooms you need.', source: 'Statistics Finland', url: 'https://stat.fi/en/statistics/asvu' },
  ],
}
