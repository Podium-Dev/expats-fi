// Approximate city centres, in decimal degrees north and east.
// The six supported cities have a sunrise and a sunset throughout the year.
export const daylightCities = [
  { name: 'Helsinki', lat: 60.17, lon: 24.94 },
  { name: 'Espoo', lat: 60.21, lon: 24.66 },
  { name: 'Vantaa', lat: 60.29, lon: 25.04 },
  { name: 'Tampere', lat: 61.5, lon: 23.76 },
  { name: 'Turku', lat: 60.45, lon: 22.27 },
  { name: 'Oulu', lat: 65.01, lon: 25.47 },
] as const

const deg = Math.PI / 180
const minute = 60_000
const j2000 = Date.UTC(2000, 0, 1, 12)
const finnishClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Helsinki',
  hourCycle: 'h23',
  hour: '2-digit',
  minute: '2-digit',
})

export function finlandDay(now: Date) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Helsinki' }).format(now)
}

export function validDay(date: string) {
  if (!/^20\d\d-\d\d-\d\d$/.test(date)) return false
  const when = Date.parse(date + 'T00:00:00Z')
  return Number.isFinite(when) && new Date(when).toISOString().slice(0, 10) === date
}

export function duration(minutes: number) {
  return Math.floor(minutes / 60) + ' h ' + (minutes % 60) + ' min'
}

export function clockTime(minutes: number) {
  const part = (n: number) => String(n).padStart(2, '0')
  return part(Math.floor(minutes / 60) % 24) + ':' + part(minutes % 60)
}

// US Naval Observatory's approximate solar coordinates and standard horizon.
// https://aa.usno.navy.mil/faq/sun_approx and https://aa.usno.navy.mil/faq/RST_defs
// Recompute at the event itself because declination can change materially over a long day.
export function daylight(date: string, city: (typeof daylightCities)[number]) {
  if (!validDay(date)) throw new RangeError('Choose a valid date between 2000 and 2099.')
  const base = Date.parse(date + 'T00:00:00Z')
  const lat = city.lat * deg
  function event(side: -1 | 1) {
    let mins = 720 - 4 * city.lon
    for (let pass = 0; pass < 3; pass++) {
      const d = (base + mins * minute - j2000) / 86_400_000
      const g = (357.529 + 0.98560028 * d) * deg
      const q = 280.459 + 0.98564736 * d
      const lambda = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * deg
      const e = (23.439 - 0.00000036 * d) * deg
      const ascension = Math.atan2(Math.cos(e) * Math.sin(lambda), Math.cos(lambda)) / deg
      const tilt = Math.asin(Math.sin(e) * Math.sin(lambda))
      const equation = q - ascension - 360 * Math.round((q - ascension) / 360)
      const hourAngle =
        Math.acos(
          (Math.sin((-50 / 60) * deg) - Math.sin(lat) * Math.sin(tilt)) / (Math.cos(lat) * Math.cos(tilt)),
        ) / deg
      mins = 720 - 4 * (city.lon + equation - side * hourAngle)
    }
    const utc = Math.round(mins)
    const [hour, min] = finnishClock
      .format(base + utc * minute)
      .split(':')
      .map(Number)
    const local = hour * 60 + min
    // Oulu's midsummer sunset can be just after local midnight the following day.
    return { utc, local: local < utc ? local + 1440 : local }
  }
  const rise = event(-1)
  const set = event(1)
  return { rise: rise.local, set: set.local, length: set.utc - rise.utc }
}

// For a same-day work or school schedule. The last window ends at the following sunset.
export function outsideHours(rise: number, set: number, start: number, end: number) {
  return {
    before: Math.max(0, Math.min(start, set) - rise),
    after: Math.max(0, set - Math.max(end, rise)),
  }
}
