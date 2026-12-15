import assert from 'node:assert/strict'
import test from 'node:test'
import { decemberCalendarEvents, jouluCalendarEvents } from '../src/data/december-events'
import { eventAdditions } from '../src/data/event-additions'
import { eventCategories } from '../src/data/events'
import { isPastEvent } from '../src/lib/events'

test('December has a useful mix of upcoming listings in every category', () => {
  const date = new Date('2026-12-02T10:00:00+02:00')
  const upcoming = decemberCalendarEvents.filter((event) => !isPastEvent(event.endDate, date))
  assert.equal(upcoming.length, 19)
  assert.deepEqual(new Set(upcoming.map((event) => event.category)), new Set(eventCategories))
  assert.equal(new Set(eventAdditions.map((event) => event.slug)).size, eventAdditions.length)
})

test('Christmas crafts and music reach the family calendar without splitting the museum listing', () => {
  const picks = decemberCalendarEvents.filter(event => event.address.endsWith(', Espoo') && event.familyFriendly)
  assert.deepEqual(picks.map(event => event.startDate).sort(), ['2026-12-15', '2026-12-16', '2026-12-19', '2026-12-20'])
  assert.equal(picks.filter(event => event.free).length, 2)
  const museum = decemberCalendarEvents.filter(event => event.slug === 'burghers-house-christmas-2026')
  assert.equal(museum.length, 1)
  assert.equal(museum[0].programmeLinks?.length, 2)
})

test('Joulu picks point to the same event records used by the main calendar', () => {
  for (const event of jouluCalendarEvents) {
    assert.equal(eventAdditions.find((entry) => entry.slug === event.slug), event)
    assert.ok(event.endDate >= event.startDate, event.slug)
    assert.equal(new URL(event.sourceUrl).protocol, 'https:')
  }
  const lux = jouluCalendarEvents.find((event) => event.slug === 'lux-helsinki-2026-2027')
  assert.ok(lux)
  assert.equal(isPastEvent(lux.endDate, new Date('2027-01-06T21:59:00Z')), false)
  assert.equal(isPastEvent(lux.endDate, new Date('2027-01-06T22:00:00Z')), true)
})
