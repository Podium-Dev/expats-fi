import assert from 'node:assert/strict'
import test from 'node:test'

import { primaryNavigation } from '../src/components/siteNavigation'
import { celebrationHref, finnishYearCards } from '../src/data/finnish-year'

test('The Finnish Year has a permanent place in Live in Finland with every celebration', () => {
  const live = primaryNavigation.find((item) => item.label === 'Live in Finland')
  const hub = live?.children?.find((item) => item.href === '/finnish-year/')
  assert.ok(hub)
  for (const card of finnishYearCards) {
    assert.ok(hub.children?.some((item) => item.href === celebrationHref(card.slug)))
  }
  assert.equal(celebrationHref('joulu'), '/joulu/')
})

test('connects Joulu from the relevant culture, family, food and events navigation groups', () => {
  const live = primaryNavigation.find((item) => item.label === 'Live in Finland')
  const explore = primaryNavigation.find((item) => item.label === 'Explore Helsinki')

  for (const [hub, group, href] of [
    [live, 'How Finland actually works', '/finnish-year/'],
    [live, 'Family', '/joulu/#events'],
    [explore, 'Food & Drink', '/joulu/finnish-christmas-food/'],
    [explore, 'Events', '/joulu/#events'],
    [explore, 'Events', '/finnish-year/'],
    [explore, 'The Finnish Year', '/joulu/'],
  ] as const) {
    assert.ok(hub?.children?.find((item) => item.label === group)?.children?.some((item) => item.href === href), group)
  }
})
