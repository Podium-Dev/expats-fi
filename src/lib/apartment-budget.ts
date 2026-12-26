import { euroCents } from './credit-compare'

export const apartmentExample = {
  sale: '165000',
  share: '35000',
  loan: '135000',
  fees: '800',
  payment: '745',
  maintenance: '265',
  financing: '142',
  future: '310',
  running: '65',
}

export function apartmentBudget(values: typeof apartmentExample) {
  const read = (field: keyof typeof apartmentExample) => euroCents(values[field])
  const sale = read('sale')
  const share = read('share')
  const loan = read('loan')
  const fees = read('fees')
  const payment = read('payment')
  const maintenance = read('maintenance')
  const financing = read('financing')
  const future = read('future')
  const running = read('running')
  if (
    sale === null ||
    share === null ||
    loan === null ||
    fees === null ||
    payment === null ||
    maintenance === null ||
    financing === null ||
    future === null ||
    running === null
  )
    return {
      error: 'Use euro amounts with up to two decimals. Enter 0 for costs that do not apply.',
    } as const
  if (sale === 0) return { error: 'Enter the selling price, excluding the housing company loan.' } as const
  if (loan > sale) return { error: 'Enter only the portion of the mortgage used to pay the seller.' } as const
  if (share === 0 && (financing > 0 || future > 0))
    return {
      error: 'Check the housing company debt. If there is none, enter 0 for both financing charges.',
    } as const
  // Ordinary fully taxable housing-company share purchase. Estimate to the nearest cent.
  const debtFree = sale + share
  const tax = Math.round((debtFree * 15) / 1000)
  const baseMonthly = payment + maintenance + running
  return {
    debtFree,
    tax,
    cash: sale - loan + fees + tax,
    now: baseMonthly + financing,
    later: baseMonthly + future,
  }
}
