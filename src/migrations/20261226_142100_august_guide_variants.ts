import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import { originalGuides } from '../data/original-guides'
import { borrowingGuide } from '../data/financial-guides'
import { eBilling } from '../data/running-a-business'
import { jobApplication, recognition, jobMarket, mobility } from '../data/searching-for-work'
import { kelaGuide } from '../data/settling-in-finland'
import {
  contractGuide,
  wagesGuide,
  workDispute,
  unemploymentGuide,
  unionGuide,
} from '../data/working-in-finland'
import { updateSeededGuides } from '../lib/update-seeded-guides'

// The August seed (dfd5df5) predates the September headline fixes. The new
// headlines and subsequent source repairs are already in the database, while
// a few sentences and embedded topic names still use the August wording.
type Change = [current: string, august: string]
function variant<T extends { slug: string }>(guide: T, ...changes: Change[]) {
  const source = originalGuides.find((row) => row.slug === guide.slug)
  if (!source) throw new Error('Missing source for ' + guide.slug)
  const previous = { ...source }
  for (const [current, august] of changes) {
    if (!previous.html.includes(current)) throw new Error('Unknown source for ' + guide.slug)
    previous.html = previous.html.replace(current, august)
    previous.description = previous.description.replace(current, august)
  }
  return { ...guide, previous }
}

function topic(current: string, august: string): Change {
  return ['<strong>' + current + '</strong>', '<strong>' + august + '</strong>']
}

export function augustVariants() {
  return [
    variant(borrowingGuide, ['repayment, not a solution', 'repayment—not a solution']),
    variant(eBilling, [
      'https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/payments/corporate-taxpayer--use-the-web-invoice/',
      'https://www.vero.fi/en/businesses-and-corporations/business-operations/electronic-invoicing/',
    ]),
    variant(kelaGuide, [
      'benefits that may matter: health, family, unemployment, housing, study, disability or pension. Read each condition separately.',
      'benefits that may matter—health, family, unemployment, housing, study, disability or pension—and read each condition separately.',
    ]),
    variant(
      contractGuide,
      topic('finnish employment contracts: what to check before signing', 'employment contract in finland'),
    ),
    variant(
      wagesGuide,
      topic('pay, working hours and employment conditions in finland', 'wages conditions in finland'),
    ),
    variant(
      workDispute,
      topic('employment rights and workplace disputes in finland', 'employment law and disputes in finland'),
    ),
    variant(
      unemploymentGuide,
      topic('job market finland and local employment services', 'employment services in finland'),
    ),
    variant(unionGuide, topic('trade unions and unemployment funds in finland', 'unions in finland')),
    variant(
      jobApplication,
      topic('finding a job in finland', 'finding work in finland: a focused search plan'),
    ),
    variant(
      jobMarket,
      topic(
        'the finnish job market: sectors, language and local realities',
        'finland labour market in finland',
      ),
    ),
    variant(
      mobility,
      topic('eures finland: finding work across europe', 'eures employment service in finland'),
    ),
    variant(
      recognition,
      topic('recognition of foreign qualifications in finland', 'foreign qualifications in finland'),
      [
        'allows and what it does not allow before applying',
        'allows—and what it does not allow—before applying',
      ],
    ),
  ]
}
export async function up(args: MigrateUpArgs) {
  await updateSeededGuides(args, augustVariants(), '2026-12-26T14:21:00.000Z', { protectLinks: true })
}

export async function down() {
  // Payload keeps the earlier versions for selective restoration.
}
