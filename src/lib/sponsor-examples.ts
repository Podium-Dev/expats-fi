import type { ComparisonKind } from './guide-listings'

type Example = {
  tab: string
  focus: string
  description: string
  ask: string
  buttonLabel: string
  evidence: string
}

export const sponsorExamples: Record<ComparisonKind, Example> = {
  move: {
    tab: 'International movers',
    focus: 'Door-to-door moves to Finland',
    description:
      'Arranges packing, transport and delivery to your new home. Request an itemised quote for your route and the volume you need to move.',
    ask: 'Does the quote cover stairs, a second delivery attempt and storage if my keys are delayed?',
    buttonLabel: 'Get a moving quote',
    evidence: 'Include the routes you cover and a sample of what your door-to-door quote includes.',
  },
  stay: {
    tab: 'Furnished stays',
    focus: 'Temporary homes in Helsinki',
    description:
      'Offers furnished studios for the first weeks after a move. Check the full price for your dates, including linen, cleaning and utilities.',
    ask: 'What would it cost to extend my stay by ten nights if my new flat is delayed?',
    buttonLabel: 'Check available dates',
    evidence: 'Show which areas you cover, your minimum stay and where a guest can check mandatory charges.',
  },
  relocation: {
    tab: 'Relocation',
    focus: 'Employees moving with family',
    description:
      'Helps families plan housing viewings and prepare for their first appointments in Finland. Ask for the scope of your employer’s package.',
    ask: 'Which appointments will you attend with me and which expenses do I pay up front?',
    buttonLabel: 'Ask about support',
    evidence:
      'Describe what a family receives, where you work and which services an employer can book directly.',
  },
  accounts: {
    tab: 'Accountants',
    focus: 'First-year bookkeeping in English',
    description:
      'Works with sole traders and small limited companies. Request a monthly estimate based on your receipts, invoices and payroll needs.',
    ask: 'What would I pay over a year including software, annual accounts and tax filings?',
    buttonLabel: 'Request a fee estimate',
    evidence:
      'List the business types you support, what your monthly fee covers and how clients get help in English.',
  },
}

export function previewLink(kind: ComparisonKind) {
  return '/partners/?guide=' + kind + '#example'
}
