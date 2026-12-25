import { matchesOriginalGuide } from '../lib/update-seeded-guides'
import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'

const providers = [
  {
    name: 'Finland Relocation Services',
    focus: 'Employer-arranged support',
    description:
      'FRS distinguishes between arranging appointments and sending someone along to help. Its quote form separates family registrations, home search and temporary accommodation.',
    ask: 'Which visits include a consultant in person, what does my family need to book and which costs are separate?',
    url: 'https://finlandrelocation.com/en/ask-for-a-quote',
    buttonLabel: 'See quote options',
  },
  {
    name: 'Victor Ek',
    focus: 'Moving belongings and settling in',
    description:
      'The relocation team offers home, school and daycare searches, temporary accommodation and help at appointments. A named contact is listed on its service page.',
    ask: 'Can you price the household shipment separately from the destination services and confirm who handles the handover?',
    url: 'https://www.victorek.fi/en/relocation-services/',
    buttonLabel: 'Find the relocation team',
  },
  {
    name: 'AMP Relocation & Consultancy',
    focus: 'Exploring an area with a family',
    description:
      'AMP describes advance visits, home search and accompanied school visits. It also offers support at the end of an assignment.',
    ask: 'Can you organise visits before we move, how many are included and can we use the same adviser when we leave?',
    url: 'https://www.relocation.fi/en/palvelut.php',
    buttonLabel: 'Review family services',
  },
]
const slug = 'guide-moving-to-finland-relocation-services'
export async function up({ payload, req }: MigrateUpArgs) {
  const {
    docs: [article],
  } = await payload.find({
    collection: 'articles',
    where: { slug: { equals: slug } },
    depth: 0,
    limit: 1,
    draft: true,
    req,
  })
  const editorConfig = await editorConfigFactory.default({ config: payload.config })
  const lexical = (html: string) => convertHTMLToLexical({ editorConfig, html, JSDOM })
  if (
    !article ||
    !matchesOriginalGuide(article, 'Relocation Services in Finland: a practical guide', lexical)
  ) {
    payload.logger.warn('Relocation content has changed. Check the existing guide before importing.')
    return
  }
  const existing = await payload.find({
    collection: 'guide-providers',
    where: { guide: { equals: article.id } },
    draft: true,
    depth: 0,
    limit: 1,
    req,
  })
  if (existing.totalDocs) throw new Error('Review existing relocation listings before importing.')
  const checkedAt = '2026-12-25T10:00:00.000Z'
  await payload.update({
    collection: 'articles',
    id: article.id,
    draft: false,
    req,
    data: {
      title: 'Relocation services in Finland and what to ask HR',
      description:
        'Compare relocation help for a move to Finland, check your employer’s package and calculate how much cash you need before expenses are repaid.',
      reviewedAt: checkedAt,
      readingMinutes: 5,
      _status: 'published',
      content: lexical(`
 <h2>Who books the move and who pays?</h2>
 <p>A relocation package might mean a consultant who arranges viewings, a removals firm paid directly by your employer or a budget you claim after you arrive. Before you spend anything, ask HR which of those you have, which suppliers you may use and what needs approval.</p>
 <p><strong>Start with free advice.</strong> Moving to the Helsinki region? <a href="https://ihhelsinki.fi/pre-arrival-support/relocation-guidance/">International House Helsinki</a> offers online information sessions. If the session and guides leave a specific issue unresolved, check its free email and 30-minute online guidance in English or Finnish. Moving elsewhere? Find the <a href="/cities/">advice desk for your city</a>.</p>
 <p><strong>Pay for a specific task.</strong> If you work during viewing hours, ask for a shortlist of homes, accompanied visits and a lease handover. If you have children, agree who contacts schools and who submits the forms. A search service cannot promise a place.</p>
 `),
      arrival: {
        glossaryLabel: 'On your expenses form',
        glossaryTitle: 'Terms to recognise',
        words: [
          { finnish: 'muuttokulut', english: 'moving expenses' },
          { finnish: 'kulukorvaus', english: 'expense reimbursement' },
          { finnish: 'kuitti', english: 'receipt' },
          { finnish: 'vuokravakuus', english: 'rental deposit' },
        ],
        providersTitle: 'Where to ask about relocation support',
        providersIntro:
          'These services publish information in English. Confirm that they cover your municipality, work in your preferred language and accept direct bookings if you are paying yourself. Ask for the name of the person who will meet you and when they can start.',
        checkedAt,
        calculatorTitle: 'How much do you need before payday?',
        requestTitle: 'Get the package in writing',
        requestText:
          'Could you confirm the total limit, which costs count towards it and what is covered for family members? Please separate supplier invoices paid directly by the company from expenses I need to pay first.\n\nWhich providers must I use, and what needs written approval before booking? Please include any limits on nights, viewings, shipment volume or storage.\n\nWhere should I submit receipts, in which currency and by what deadline? When should I expect reimbursement? Please also explain any payroll deductions or repayment conditions if the move is delayed or my employment ends.',
        checksTitle: 'Check the small print before booking',
        questions: [
          {
            question: 'Can I choose my own mover?',
            answer: lexical(
              '<p>Check whether HR requires an approved company or more than one estimate. If the shipment is separate, prepare a <a href="/resources/guide-moving-to-finland-international-movers/">room-by-room inventory</a> and ask how long storage is covered if you arrive before your keys are ready.</p>',
            ),
          },
          {
            question: 'What happens if I cannot find a permanent home in time?',
            answer: lexical(
              '<p>Ask for the last covered night, a contact who can approve an extension, and who pays for changes. Compare <a href="/resources/guide-housing-furnished-apartments-in-finland/">furnished stays</a> on the same dates. Check deposits separately because you may need to fund two at once.</p>',
            ),
          },
          {
            question: 'What should I ask for if my family joins later?',
            answer: lexical(
              '<p>Check whether a second trip, a separate shipment, appointment support and time off for school visits are included. Ask the school or municipality to confirm admissions directly. For a Helsinki move, check the <a href="/family/schooling-in-helsinki/">mid-year options</a> early.</p>',
            ),
          },
          {
            question: 'What should I keep under my control?',
            answer: lexical(
              '<p>Keep copies of quotes, approvals, receipts and appointment confirmations. Ask which steps require you in person. Use the secure channel agreed with HR or the authority for identity documents. Keep bank credentials to yourself.</p>',
            ),
          },
        ],
        nextTitle: 'Plan the move yourself',
        links: [
          { label: 'Your first 90 days', href: '/start-here/first-90-days-in-finland/' },
          {
            label: 'Compare international movers',
            href: '/resources/guide-moving-to-finland-international-movers/',
          },
          {
            label: 'Find a furnished first home',
            href: '/resources/guide-housing-furnished-apartments-in-finland/',
          },
          { label: 'Schools in Helsinki', href: '/family/schooling-in-helsinki/' },
        ],
      },
    },
  })
  for (const [i, row] of providers.entries())
    await payload.create({
      collection: 'guide-providers',
      req,
      draft: false,
      data: {
        ...row,
        guide: article.id,
        placement: 'editorial',
        position: (i + 1) * 10,
        _status: 'published',
      },
    })
}
export async function down(_args: MigrateDownArgs) {
  throw new Error(
    'Keep editor changes and listing history. Use Payload to withdraw the guide and its listings.',
  )
}
