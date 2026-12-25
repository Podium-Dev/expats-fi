// A small vocabulary lookup, not a document translator. Keep all recognised
// labels fixed so free text (names, addresses, prices) never enters a result.
const terms = [
  ['h huone huonetta', 'h · huone', 'Room. The count normally includes the living room.'],
  ['yksiö', 'yksiö', 'Studio with one main room.'],
  ['kaksio', 'kaksio', 'Two main rooms, typically a living room and one bedroom.'],
  ['oh olohuone', 'oh · olohuone', 'Living room.'],
  ['mh makuuhuone', 'mh · makuuhuone', 'Bedroom.'],
  ['k keittiö', 'k · keittiö', 'Kitchen. Check the floor plan to see whether it is separate.'],
  ['avok avokeittiö', 'avok · avokeittiö', 'Open kitchen.'],
  ['keittokomero', 'kk · keittokomero', 'Kitchenette. Check the worktop space and appliances.'],
  ['kuukausi kuukautta', 'kk · kuukausi', 'Month. A price followed by €/kk is a monthly amount.'],
  ['kk', 'kk', 'Can mean a kitchenette in a floor plan or a month in a price or duration.'],
  ['kph kylpyhuone', 'kph · kylpyhuone', 'Bathroom. Check whether a washing machine fits.'],
  ['s sauna', 's · sauna', 'Sauna. Check whether it is private or shared.'],
  ['vh vaatehuone', 'vh · vaatehuone', 'Walk-in closet.'],
  ['et eteinen', 'et · eteinen', 'Entrance hall.'],
  ['pvk parveke', 'pvk · parveke', 'Balcony.'],
  ['var varasto', 'var · varasto', 'Storage space. Ask about its location and access.'],
  ['hissi', 'hissi', 'Lift. Ask if there are steps between the entrance and the lift.'],
  ['kerros', 'kerros', 'Floor of the building.'],
  ['kalustettu kalustettuna', 'kalustettu', 'Furnished. Request an inventory.'],
  ['vuokra', 'vuokra', 'Rent. Check which running costs are included.'],
  [
    'vakuus vuokratakuu vuokravakuus',
    'vakuus · vuokratakuu',
    'Security deposit. Check when it is due and how it is returned.',
  ],
  ['vesimaksu', 'vesimaksu', 'Water charge. Ask if it is per person or metered.'],
  ['vapautuu', 'vapautuu', 'Becomes available. Confirm the day and time for keys.'],
  ['kerrostalo', 'kerrostalo', 'Block of flats.'],
  ['rivitalo', 'rivitalo', 'Terraced or row house.'],
  ['paritalo', 'paritalo', 'Semi-detached house with two homes.'],
  ['omakotitalo', 'omakotitalo', 'Detached house.'],
  ['myyntihinta', 'myyntihinta', 'Sale price. Ask about any share of housing company debt.'],
  ['velaton hinta', 'velaton hinta', 'Debt-free price, including the share of housing company debt.'],
  ['velkaosuus', 'velkaosuus', 'Share of debt allocated to the apartment.'],
  ['yhtiövastike', 'yhtiövastike', 'Housing company charge. Ask for the breakdown.'],
  ['hoitovastike', 'hoitovastike', 'Charge for running and maintaining the building.'],
  [
    'rahoitusvastike',
    'rahoitusvastike',
    'Financing charge for housing company debt. Check when repayments change.',
  ],
] as const

const glossary = new Map<string, { term: string; meaning: string }>()
for (const [keys, term, meaning] of terms) {
  const item = { term, meaning }
  // The sale price phrase must be present in full.
  for (const key of keys === 'velaton hinta' ? [keys] : keys.split(' ')) glossary.set(key, item)
}

export function housingTerms(input: string) {
  const ad = input.slice(0, 800).normalize('NFC').toLocaleLowerCase('fi')
  const result = new Set<{ term: string; meaning: string }>()
  for (const match of ad.matchAll(/velaton\s+hinta|[\p{L}]+/gu)) {
    const before = ad.slice(0, match.index).trimEnd()
    const after = ad.slice(match.index + match[0].length).trimStart()
    let key = match[0].replace(/\s+/g, ' ')
    if (key === 'kk') {
      if (/[/€\d]$/.test(before)) key = 'kuukausi'
      else if (/[+,]$/.test(before) || /(?:\d\s*h|yksiö|kaksio)$/.test(before) || after.startsWith('+'))
        key = 'keittokomero'
    }
    const term = glossary.get(key)
    if (term) result.add(term)
  }
  return [...result]
}
