import { stock, produce } from './stock'

export const shoppingKey = 'expats-dairy-list'

export function listItems(names: unknown) {
  if (!Array.isArray(names)) return []
  return stock
    .filter((item) => names.includes(item.name))
    .map((item) => ({
      name: item.name,
      fi: produce.includes(item) ? item.name + ' peruna' : item.name,
      en: item.en,
    }))
}

export function shoppingText(names: string[]) {
  return [
    'Ostoslista · Shopping list',
    ...listItems(names).map(({ fi, en }) => '[ ] ' + fi + ' — ' + en),
    'Expats.fi · Lost in the Aisles',
  ].join('\n')
}
