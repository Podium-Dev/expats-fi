import { cents } from './arrival-quotes'

export type Phase = { people: string; nights: string }
type Price = { rate: string; fees: string }
const count = (s: string) => (/^\d{1,3}$/.test(s) ? Number(s) : 0)
export function planRooms(phases: Phase[], capacity: string) {
  const beds = count(capacity)
  if (!beds || !phases.length || phases.length > 12) return null
  let peak = 0,
    nights = 0,
    peopleNights = 0,
    unitNights = 0
  const schedule = []
  for (const phase of phases) {
    const people = count(phase.people)
    const length = count(phase.nights)
    if (!people || !length) return null
    const units = Math.ceil(people / beds)
    peak = Math.max(peak, units)
    nights += length
    unitNights += length * units
    peopleNights += length * people
    schedule.push({ people, nights: length, units })
  }
  return {
    schedule,
    beds,
    nights,
    unitNights,
    peak,
    held: peak * nights,
    unused: unitNights * beds - peopleNights,
  }
}
type Plan = NonNullable<ReturnType<typeof planRooms>>
export function roomPrice(nights: number, { rate, fees }: Price) {
  const amount = cents(rate),
    extra = fees.trim() ? cents(fees) : 0
  const result = nights * amount + extra
  if (amount <= 0 || !Number.isSafeInteger(result) || !Number.isInteger(nights) || nights < 1) return null
  return result
}
export function nightCount(n: number, unit = 'apartment') {
  return `${n} ${unit} night${n === 1 ? '' : 's'}`
}
function peopleCount(n: number) {
  return n === 1 ? '1 person' : `${n} people`
}

export function roomEnquiry(plan: Plan) {
  return [
    'Hello,',
    `Please quote for accommodation near [site and town] from [arrival date]. We need space for up to ${peopleCount(plan.beds)} per apartment, each with a separate bed.`,
    ...plan.schedule.map(
      ({ people, nights, units }, i) =>
        `Phase ${i + 1} — ${peopleCount(people)} for ${nights} night${nights === 1 ? '' : 's'} (${units} apartment${units === 1 ? '' : 's'}).`,
    ),
    plan.unitNights === plan.held
      ? `Please price the full stay of ${nightCount(plan.unitNights)}.`
      : `Please price the changing schedule (${nightCount(plan.unitNights)}) and keeping the peak number of apartments throughout (${nightCount(plan.held)}).`,
    'Please include all taxes, cleaning, laundry, parking and changeover charges. Show any refundable deposit separately. Can you confirm the floor plan, guest changes, release dates, extension terms and invoice requirements?',
    'Thank you.',
  ].join('\n\n')
}
