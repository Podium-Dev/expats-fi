export type Instalments = {
  months: string
  payment: string
  fees: string
}

export const sampleOffers: [Instalments, Instalments] = [
  { months: '12', payment: '90', fees: '20' },
  { months: '24', payment: '48', fees: '0' },
]

// Accept Finnish and English decimal separators. Reject ambiguous thousands separators,
// signs and exponents. Work in cents so the displayed totals add up exactly.
export function euroCents(raw: string) {
  const match = raw.trim().match(/^(\d{1,8}|\d{1,3}(?:[ \u00a0\u202f]\d{3}){1,2})(?:[,.](\d{1,2}))?$/)
  if (!match) return null
  return Number(match[1].replace(/\s/g, '')) * 100 + Number((match[2] ?? '').padEnd(2, '0'))
}

export function repayment(amount: number, plan: Instalments) {
  const months = Number(plan.months)
  const payment = euroCents(plan.payment)
  const fees = euroCents(plan.fees)
  if (!/^\d{1,3}$/.test(plan.months.trim()) || months < 1 || months > 600)
    return { error: 'Enter a whole number of months between 1 and 600.' }
  if (!payment) return { error: 'Enter a positive monthly payment with up to two decimals.' }
  if (fees === null) return { error: 'Enter other fees with up to two decimals. Use 0 for none.' }
  const total = payment * months + fees
  if (total < amount)
    return {
      error:
        'The payments add up to less than the amount borrowed. Check for a different final payment or a missing instalment.',
    }
  return { total, cost: total - amount }
}

const price = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })
export function creditPrice(cents: number) {
  return price.format(cents / 100)
}
