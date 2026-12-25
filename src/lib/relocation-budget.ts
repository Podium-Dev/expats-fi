import { cents } from './arrival-quotes'

export const budgetFields = [
  ['eligible', 'Eligible costs you pay'],
  ['cap', 'Remaining reimbursement limit'],
  ['other', 'Costs outside the policy'],
  ['held', 'Refundable deposits you pay'],
] as const
export type RelocationBudget = Record<(typeof budgetFields)[number][0], string>

export function relocationBalance(row: RelocationBudget) {
  const [eligible, cap, other, held] = budgetFields.map(([key]) => cents(row[key]))
  if (![eligible, cap, other, held].every(Number.isFinite)) return null
  const refund = Math.min(eligible, cap)
  return {
    advance: eligible + other + held,
    refund,
    held,
    cost: eligible + other - refund,
  }
}
