import type { Article } from '@/payload-types'

type Node = { text?: string; children?: Node[] }
function plain(node: Node): string {
  return node.text ?? node.children?.map(plain).join('') ?? ''
}

// Only suppress the original generator's stock blocks, preserving editorial additions.
export function guideContent(content: Article['content'], description: string) {
  const nodes = content.root.children
  const boilerplate = [
    ['What this guide is for', 'This is an original Expats.fi editorial guide to'],
    ['Questions worth answering early', 'Which Finnish authority, provider or organisation owns the decision?'],
    ['Keep a small Finland file', 'Save the official page you used, the date you checked it'],
  ]
  const omit = new Set<number>()
  nodes.forEach((node, i) => {
    const text = plain(node as Node).trim()
    if (!i && text === description.trim()) omit.add(i)
    if (
      node.type === 'heading' &&
      nodes[i + 1] &&
      boilerplate.some(([heading, start]) => text === heading && plain(nodes[i + 1] as Node).startsWith(start))
    ) {
      omit.add(i)
      omit.add(i + 1)
    }
  })
  return { ...content, root: { ...content.root, children: nodes.filter((_, i) => !omit.has(i)) } }
}

const sources = [
  [
    'guide-living-in-finland-tax',
    'Request a tax card from Vero',
    'https://www.vero.fi/en/individuals/tax-cards-and-tax-returns/tax_card/request-a-new-tax-card/',
    'Have your income estimate and details of income already earned ready before opening MyTax.',
  ],
  [
    'vat-or-no-vat-',
    'Vero · VAT registration',
    'https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/vat/how-to-register-for-vat/',
    'Check your registration status before agreeing the invoice wording.',
  ],
  [
    'teeth-cleaning-',
    'Helsinki · Dental care fees',
    'https://www.hel.fi/en/health-and-social-services/health-care/dental-care/dental-care-fees',
    'Compare the fee list with the treatment proposed. Outside Helsinki, check with your local provider.',
  ],
  [
    'renting-out-your-finnish-',
    'Vero · Rental income deductions',
    'https://www.vero.fi/en/individuals/property/rental_income/deductions/',
    'Separate loan costs from housing company charges before checking the deduction categories.',
  ],
  [
    'permanent-residence-rules-',
    'Migri · Permanent residence routes',
    'https://migri.fi/en/information-on-permanent-residence-permits',
    'Check your application date and the route you applied under.',
  ],
  [
    'permanent-residence-in-finland-do-',
    'Migri · Evidence of language skills',
    'https://migri.fi/en/permanent-residence-permit-language-skills',
    'Compare the exact wording of your certificate with the evidence accepted for your route.',
  ],
  [
    'left-your-bag-',
    'VR · Customer service',
    'https://www.vr.fi/en/customer-service',
    'Record the train number, carriage, seat and time before contacting the operator.',
  ],
  [
    'kela-maternity-benefits-',
    'Kela · Maternity package or cash benefit',
    'https://www.kela.fi/maternity-package-or-cash-benefit',
    'Check your application and any requests for attachments in OmaKela.',
  ],
  [
    'is-ammattikoulu-',
    'Finnish National Agency for Education · Vocational studies',
    'https://www.oph.fi/en/education-and-qualifications/information-study-opportunities-vet-and-residence-finland',
    'Ask the school to confirm fees in writing for your start date and programme.',
  ],
  [
    'can-a-grandparent-',
    'Finland Abroad · Child passport applications (US example)',
    'https://finlandabroad.fi/web/usa/passport-application-for-a-child',
    'Ask your own mission which adults must attend for your appointment type.',
  ],
  [
    '15-ects-',
    'University of Helsinki · Finnish courses',
    'https://www.helsinki.fi/en/admissions-and-education/open-university/open-university-studies-degree-programme/languages-and-literatures-finland/finnish-foreigners',
    'Check course credit totals, prerequisites and transcript timing before enrolling.',
  ],
]
export function sourceFor(slug: string) {
  return sources.find(([prefix]) => slug.startsWith(prefix))
}
