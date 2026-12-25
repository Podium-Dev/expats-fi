import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import { accountantIntro, accountantChecks, accountantProviders } from '../data/accountant-guide-seed'

const slug = 'english-speaking-accountants-finland'
export async function up({ payload, req }: MigrateUpArgs) {
  const found = await payload.find({
    collection: 'articles',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    draft: true,
    req,
  })
  if (found.totalDocs) throw new Error('Review the existing accountant comparison before importing content.')
  const editorConfig = await editorConfigFactory.default({ config: payload.config })
  const lexical = (html: string) => convertHTMLToLexical({ editorConfig, html, JSDOM })
  const article = await payload.create({
    collection: 'articles',
    draft: false,
    req,
    data: {
      slug,
      title: 'English-speaking accountants in Finland',
      description:
        'Compare bookkeeping services for a Finnish sole trader or limited company. Calculate first-year fees and prepare a request for a written quote in English.',
      category: 'Work & money',
      publishedAt: '2026-12-25T10:00:00.000Z',
      readingMinutes: 5,
      _status: 'published',
      content: lexical(accountantIntro),
      arrival: {
        glossaryLabel: 'On the proposal',
        glossaryTitle: 'Words to look for',
        words: [
          { finnish: 'tilitoimisto', english: 'accounting firm' },
          { finnish: 'kirjanpito', english: 'bookkeeping' },
          { finnish: 'tosite', english: 'voucher or supporting record' },
          { finnish: 'tilinpäätös', english: 'financial statements' },
          { finnish: 'palkanlaskenta', english: 'payroll' },
        ],
        providersTitle: 'Where to ask for a quote in English',
        providersIntro:
          'Each service describes English-language support for Finnish small businesses. We checked the public service pages. Confirm fees, capacity and who will handle your account directly.',
        checkedAt: '2026-12-25T10:00:00.000Z',
        calculatorTitle: 'Which quote costs less over a year?',
        requestTitle: 'Ask for the same scope in writing',
        requestText:
          'Please show the monthly bookkeeping fee, transaction allowance and overage rates. List software, payroll, bank connections, setup and handover separately. Please state whether the figures include VAT.\n\nWhat does the year-end fee cover? Please specify who prepares and files each return, which reports are available in English and what advice is billed by the hour.\n\nWho would handle my account, what would you need before we start and how would I export my records if I changed provider?',
        checksTitle: 'Before signing the agreement',
        questions: accountantChecks.map(([question, copy]) => ({
          question,
          answer: lexical('<p>' + copy + '</p>'),
        })),
        nextTitle: 'Set up the rest of your business',
        links: [
          {
            label: 'Starting a business in Finland',
            href: '/resources/guide-entrepreneurship-establishing/',
          },
          { label: 'Understand business tax', href: '/resources/guide-entrepreneurship-taxation/' },
          {
            label: 'Plan for your first employee',
            href: '/resources/guide-entrepreneurship-employer-information/',
          },
        ],
      },
    },
  })
  for (const [index, row] of accountantProviders.entries())
    await payload.create({
      collection: 'guide-providers',
      req,
      draft: false,
      data: {
        ...row,
        guide: article.id,
        placement: 'editorial',
        position: (index + 1) * 10,
        _status: 'published',
      },
    })
}
export async function down(_args: MigrateDownArgs) {
  throw new Error('Keep editor changes and listing history. Unpublish the guide to withdraw it.')
}
