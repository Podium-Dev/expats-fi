import { strict as assert } from 'node:assert'
import test from 'node:test'
import { cities } from '../src/data/cities'
import { clockTime, daylight, daylightCities, finlandDay, outsideHours, validDay } from '../src/lib/daylight'

test('solar estimates match independent references in all six cities including clock change dates', () => {
  // 2026 monthly city tables at timeanddate.com/sun/finland/<city>?month=<number>.
  const checks = [
    ['Helsinki', '12-21', 9 * 60 + 23, 15 * 60 + 12],
    ['Espoo', '02-15', 8 * 60, 17 * 60 + 11],
    ['Vantaa', '09-15', 6 * 60 + 47, 19 * 60 + 41],
    ['Tampere', '03-29', 6 * 60 + 57, 20 * 60 + 3],
    ['Turku', '10-25', 7 * 60 + 36, 16 * 60 + 52],
    ['Oulu', '06-21', 2 * 60 + 18, 24 * 60 + 21],
  ] as const
  assert.deepEqual(
    daylightCities.map(({ name }) => name),
    cities.map(({ name }) => name),
  )
  for (const [name, day, rise, set] of checks) {
    const city = daylightCities.find((city) => city.name === name)!
    const result = daylight('2026-' + day, city)
    assert.ok(Math.abs(result.rise - rise) <= 3, name + ' sunrise')
    assert.ok(Math.abs(result.set - set) <= 3, name + ' sunset')
    assert.ok(Math.abs(result.length - (set - rise)) <= 4, name + ' duration')
  }
})

test('there is one sunrise and subsequent sunset for every city on every day of a leap year', () => {
  for (let d = 0; d < 366; d++) {
    const when = new Date(Date.UTC(2028, 0, d + 1)).toISOString().slice(0, 10)
    for (const city of daylightCities) {
      const { rise, set, length } = daylight(when, city)
      assert.ok(rise > 0 && rise < 720 && set > 720 && set < 1500)
      assert.ok(length > 180 && length < 1440)
      assert.equal(length, set - rise)
      assert.match(clockTime(set), /^([01]\d|2[0-3]):[0-5]\d$/)
    }
  }
})

test('daylight around a day shift handles short days, early finishes and late starts', () => {
  assert.deepEqual(outsideHours(550, 900, 540, 1020), { before: 0, after: 0 })
  assert.deepEqual(outsideHours(550, 900, 300, 540), { before: 0, after: 350 })
  assert.deepEqual(outsideHours(550, 900, 960, 1200), { before: 350, after: 0 })
  assert.deepEqual(outsideHours(200, 1450, 540, 1020), { before: 340, after: 430 })
  assert.equal(clockTime(1450), '00:10')
})

test('dates respect the Finnish calendar day and disallow impossible or out-of-range values', () => {
  assert.equal(finlandDay(new Date('2026-12-31T22:30:00Z')), '2027-01-01')
  assert.equal(finlandDay(new Date('2026-06-22T21:15:00Z')), '2026-06-23')
  assert.ok(validDay('2028-02-29'))
  for (const invalid of ['', '2026-02-29', '2028-02-30', '2030-01-01x', '2100-01-01']) {
    assert.equal(validDay(invalid), false)
    assert.throws(() => daylight(invalid, daylightCities[0]), RangeError)
  }
})
