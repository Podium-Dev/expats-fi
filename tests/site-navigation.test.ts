import assert from 'node:assert/strict'
import test from 'node:test'

import { primaryNavigation } from '../src/components/siteNavigation'
import { jouluGuides } from '../src/data/joulu'

test('Joulu has a permanent place in Explore Helsinki and all of its guide links', () => {
  const explore = primaryNavigation.find((item) => item.label === 'Explore Helsinki')
  const joulu = explore?.children?.find((item) => item.href === '/joulu/')

  assert.ok(joulu)
  assert.ok(joulu.children?.some((item) => item.href === '/joulu/#calendar'))
  for (const guide of jouluGuides) {
    assert.ok(joulu.children?.some((item) => item.href === `/joulu/${guide.slug}/`))
  }
})

test('connects Joulu from the relevant culture, family, food and events navigation groups', () => {
  const live = primaryNavigation.find((item) => item.label === 'Live in Finland')
  const explore = primaryNavigation.find((item) => item.label === 'Explore Helsinki')

  for (const [hub, group, href] of [
    [live, 'How Finland actually works', '/joulu/'],
    [live, 'Family', '/joulu/#events'],
    [explore, 'Food & Drink', '/joulu/finnish-christmas-food/'],
    [explore, 'Events', '/joulu/#events'],
  ] as const) {
    assert.ok(hub?.children?.find((item) => item.label === group)?.children?.some((item) => item.href === href), group)
  }
})
