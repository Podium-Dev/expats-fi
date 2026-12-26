import { euroCents } from './credit-compare'

export type VatBasis = 'net' | 'gross'

export function rateInHundredths(raw: string) {
  const match = raw.trim().match(/^(\d{1,3})(?:[,.](\d{1,2}))?$/)
  if (!match) return null
  const basisPoints = 100 * Number(match[1]) + Number((match[2] ?? '').padEnd(2, '0'))
  return basisPoints <= 10000 ? basisPoints : null
}

// One VAT rate per calculation. Round the VAT component once and use the
// difference for the net amount so the displayed cents always balance.
export function vatAmount(raw: string, rate: string, basis: VatBasis) {
  const amount = euroCents(raw)
  const bp = rateInHundredths(rate)
  if (amount === null || bp === null) return null
  const divisor = basis === 'gross' ? 10000 + bp : 10000
  const vat = Math.round((amount * bp) / divisor)
  const gross = basis === 'gross' ? amount : amount + vat
  return { net: gross - vat, vat, gross }
}
