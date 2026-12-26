import { euroCents } from './credit-compare'

export const commuteDays = '12'
export const exampleHomes = [
  { rent: '1000', extras: '50', minutes: '40', fare: '5', pass: '82' },
  { rent: '900', extras: '50', minutes: '80', fare: '8', pass: '90' },
]
export type CommuteHome = (typeof exampleHomes)[number]

export function wholeNumber(input: string, limit: number) {
  return /^\d{1,4}$/.test(input.trim()) && Number(input) <= limit ? Number(input) : null
}

export function commuteCost(home: CommuteHome, daysInput: string) {
  const days = wholeNumber(daysInput, 30)
  const rent = euroCents(home.rent)
  const extras = euroCents(home.extras)
  const minutes = wholeNumber(home.minutes, 1440)
  const fare = euroCents(home.fare)
  const pass = home.pass.trim() === '' ? undefined : euroCents(home.pass)
  if (days === null || rent === null || extras === null || minutes === null || fare === null || pass === null)
    return null
  const singles = fare * days
  const travel = pass === undefined ? singles : Math.min(pass, singles)
  const option =
    pass === undefined || singles < pass
      ? 'Daily fares'
      : pass === singles
        ? 'Same price either way'
        : '30-day ticket'
  return { travel, option, minutes: days * minutes, total: rent + extras + travel }
}

export function duration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  return [hours ? hours + ' h' : '', minutes % 60 || !hours ? (minutes % 60) + ' min' : '']
    .filter(Boolean)
    .join(' ')
}
