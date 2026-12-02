import assert from 'node:assert/strict'
import test from 'node:test'

import { primaryNavigation } from '../src/components/siteNavigation'

test('both menus show the same short set of Finnish Year shortcuts', () => {
  for (const label of ['Live in Finland', 'Explore Helsinki']) {
    const menu = primaryNavigation.find((item) => item.label === label)
    assert.ok(menu?.children, label)
    const groups = menu.children.filter((item) => item.href === '/finnish-year/')
    assert.equal(groups.length, 1, label)
    assert.equal(groups[0].label, 'The Finnish Year')
    assert.deepEqual(groups[0].children?.map((link) => link.href), [
      '/joulu/',
      '/finnish-year/paasiainen/',
      '/finnish-year/vappu/',
      '/finnish-year/juhannus/',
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
