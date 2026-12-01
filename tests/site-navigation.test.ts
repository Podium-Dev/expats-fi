import assert from 'node:assert/strict'
import test from 'node:test'

import { primaryNavigation } from '../src/components/siteNavigation'

test('each relevant menu links to The Finnish Year once without duplicating the calendar', () => {
  for (const label of ['Live in Finland', 'Explore Helsinki']) {
    const menu = primaryNavigation.find((item) => item.label === label)
    assert.ok(menu?.children, label)
    const links = menu.children.flatMap((item) => [item, ...(item.children ?? [])])
    assert.deepEqual(links.filter((item) => item.href.startsWith('/finnish-year/')), [
      { label: 'The Finnish Year', href: '/finnish-year/' },
    ])
  }
})

test('preserves useful Joulu links in the family, food and events navigation groups', () => {
  const live = primaryNavigation.find((item) => item.label === 'Live in Finland')
  const explore = primaryNavigation.find((item) => item.label === 'Explore Helsinki')

  for (const [hub, group, href] of [
    [live, 'Family', '/joulu/#events'],
    [explore, 'Food & Drink', '/joulu/finnish-christmas-food/'],
    [explore, 'Events', '/joulu/#events'],
  ] as const) {
    assert.ok(hub?.children?.find((item) => item.label === group)?.children?.some((item) => item.href === href), group)
  }
})
