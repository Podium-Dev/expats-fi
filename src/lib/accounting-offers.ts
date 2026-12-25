import { cents } from './arrival-quotes'

export const feeFields = [
  ['monthly', 'Monthly bookkeeping'],
  ['extras', 'Monthly software, payroll and other fees'],
  ['annual', 'Year-end accounts and returns'],
  ['setup', 'One-off setup and handover'],
] as const
export type FeeOffer = Record<(typeof feeFields)[number][0], string>
export const blankFees = (): FeeOffer => ({ monthly: '', extras: '', annual: '', setup: '' })
export function annualFees(row: FeeOffer) {
  const monthly = cents(row.monthly)
  const recurring = 12 * (monthly + cents(row.extras)) + cents(row.annual)
  const first = recurring + cents(row.setup)
  return monthly > 0 && Number.isFinite(first) ? { first, recurring } : null
}
