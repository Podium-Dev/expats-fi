export type GuideKind = 'move' | 'stay'
export type Offer = {
  label: string
  rate: string
  perNight: boolean
  extras: string
  final: string
  deposit: string
  advance: string
}

export function sampleOffers(kind: GuideKind): Offer[] {
  const values =
    kind === 'move'
      ? [
          ['1350', '220', '180'],
          ['1620', '0', '40'],
          ['1480', '90', '145'],
        ]
      : [
          ['58', '0', '90', '350', '500'],
          ['1890', '0', '0', '0', '1890'],
          ['54', '120', '80', '600', '250'],
        ]
  return values.map(([rate, extras, final, deposit = '', advance = ''], i) => ({
    label: 'Option ' + String.fromCharCode(65 + i),
    rate,
    extras,
    final,
    deposit,
    advance,
    perNight: kind === 'stay' && i !== 1,
  }))
}

export function cents(value: string) {
  const decimal = value.trim().replace(',', '.')
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(decimal)) return NaN
  return Math.round(Number(decimal) * 100)
}

export function calculateOffer(row: Offer, kind: GuideKind, nights: number) {
  const stay = kind === 'stay'
  if (stay && (!Number.isInteger(nights) || nights < 1 || nights > 365)) return null
  const rate = cents(row.rate)
  if (!(rate > 0)) return null
  const cost = rate * (stay && row.perNight ? nights : 1) + cents(row.extras) + cents(row.final)
  const deposit = stay ? cents(row.deposit) : 0
  const advance = stay ? cents(row.advance) : 0
  if (!Number.isFinite(cost + deposit + advance) || advance > cost) return null
  return { cost, upFront: advance + deposit, held: deposit, balance: cost - advance }
}

const price = new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})
const priceWithCents = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })
export const euros = (cents: number) => (cents % 100 ? priceWithCents : price).format(cents / 100)

export function departure(checkIn: string, nights: number) {
  if (!checkIn || !Number.isInteger(nights) || nights < 1 || nights > 365) return ''
  const day = new Date(checkIn + 'T00:00:00Z')
  if (!Number.isFinite(day.valueOf())) return ''
  day.setUTCDate(day.getUTCDate() + nights)
  return day.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}
