export const airportRoutes = {
  helsinki: 'Helsinki Central',
  address: 'Another Helsinki region address',
  onward: 'An onward train to another city',
} as const

export type AirportRoute = keyof typeof airportRoutes
export type ChildBand = 'none' | 'small' | 'school' | 'both'

export function airportNotes(route: AirportRoute, child: ChildBand, late: boolean) {
  const onward = route === 'onward'
  const steps =
    route === 'helsinki'
      ? [
          'Choose HSL zones ABC from Lentoasema to Helsinki. Both I and P trains go to Helsinki Central. Bus 600 is another option.',
          'For an adult single, select ABC and tap a supported card on the reader when boarding. Alternatively, buy at a station machine or have the ticket in the HSL app before boarding.',
        ]
      : onward
        ? [
            'Check whether the VR itinerary starts at Helsinki Airport. If it does, follow the included connection to your long-distance train.',
            'If your rail ticket starts elsewhere, check the HSL ticket to that station separately. For Tampere via Tikkurila, look for the P train and confirm your connection in VR.',
          ]
        : [
            'Enter the full address in the HSL Journey Planner, starting from Lentoasema. Check the zones for the entire route before paying.',
            'Save the final stop and walking directions. For a transfer, make sure your ticket still covers the next boarding.',
          ]

  if (child === 'school' || child === 'both')
    steps.push(
      'For ages 7 to 17 on HSL, buy a child single at a machine or in the app. A contactless bank card buys an adult ticket.',
    )
  if (child === 'small' || child === 'both') steps.push('Children under 7 travel free on HSL.')
  if (onward && child !== 'none') steps.push('Check the child fares and seats on the VR booking separately.')
  if (late)
    steps.push(
      'Search for a later departure too. After midnight use the next calendar date. Confirm the last connection and key pickup time.',
    )
  steps.push(
    'Check live departures before you leave arrivals. Follow the train signs to the lift or escalator under the terminal. Buses leave outside arrivals.',
  )
  return steps
}

export const internetOptions = {
  unsure: 'I need to check what the rent covers',
  included: 'Basic broadband is included',
  separate: 'I need my own contract',
} as const
export type InternetOption = keyof typeof internetOptions

export function landlordNote(plan: InternetOption, move: boolean, finnish: boolean) {
  const en = {
    unsure:
      'Does the rent include broadband? If so, which provider and basic speed does it cover, and how do I activate it?',
    included:
      'Could you confirm the provider, included speed and activation instructions for the building broadband?',
    separate:
      'Which broadband connections are available in the flat, and which providers can I contact to arrange my own service?',
  }
  const fi = {
    unsure:
      'Sisältyykö vuokraan nettiyhteys? Jos sisältyy, mikä on operaattori ja liittymän perusnopeus? Miten saan yhteyden käyttöön?',
    included:
      'Voisitko vahvistaa taloyhtiölaajakaistan operaattorin ja vuokraan sisältyvän perusnopeuden sekä lähettää käyttöönotto-ohjeet?',
    separate:
      'Millaisia nettiyhteyksiä asuntoon on saatavilla? Miltä operaattoreilta voin tilata oman liittymän?',
  }
  const message = finnish
    ? [
        'Hei,',
        fi[plan],
        'Mitä pistoketta käytän? Onko asunnossa valmiina modeemi tai reititin vai pitääkö minun hankkia laite itse?',
        move ? 'Voinko sopia käyttöönotosta jo ennen muuttopäivää?' : '',
        'Kiitos avusta!',
      ]
    : [
        'Hello,',
        en[plan],
        'Which socket should I use? Is there a modem or router in the flat, or do I need to supply my own?',
        move ? 'Can I arrange activation before I move in?' : '',
        'Thanks for your help!',
      ]
  return message.filter(Boolean).join('\n\n')
}
