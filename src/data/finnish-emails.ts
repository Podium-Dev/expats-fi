export const emailPath = '/learn-finnish/email-templates/'
export const emailTitle = 'Finnish email templates for everyday life'
export const emailIntro =
  'Write to a landlord, employer, school or online shop in Finnish. Copy a sample email, check the English translation and save both versions for later.'

export type Example = {
  id: string
  title: string
  tip: string
  fi: [subject: string, body: string]
  en: [subject: string, body: string]
}

type Topic = {
  id: string
  title: string
  guide: string
  link: string
  examples: Example[]
}

export const emailTopics: Topic[] = [
  {
    id: 'housing',
    title: 'Renting a home',
    guide: '/housing/',
    link: 'Renting, deposits and repairs',
    examples: [
      {
        id: 'viewing',
        title: 'Ask to view a flat',
        tip: 'Add the street address or listing reference so the agent knows which flat you mean.',
        fi: [
          'Asuntonäyttö – [osoite]',
          'Olen kiinnostunut vuokra-asunnosta osoitteessa [osoite]. Onko asunto vielä vapaa? Voisinko tulla katsomaan sitä [päivä ja aika]? Voin tarvittaessa sopia myös muusta ajasta.',
        ],
        en: [
          'Flat viewing – [address]',
          'I am interested in the rental flat at [address]. Is it still available? Could I come to see it on [date and time]? I can also arrange another time if needed.',
        ],
      },
      {
        id: 'keys',
        title: 'Arrange key collection',
        tip: 'For a late arrival, ask about an alternative while the office is still open.',
        fi: [
          'Avainten nouto – [osoite]',
          'Muutan asuntoon [päivämäärä]. Mistä ja mihin aikaan voin noutaa avaimet? Mitä minun pitää ottaa mukaan? Jos saavun toimiston sulkemisen jälkeen, miten avainten luovutus onnistuu?',
        ],
        en: [
          'Collecting the keys – [address]',
          'I am moving into the flat on [date]. Where and when can I collect the keys? What should I bring? If I arrive after the office closes, how can we arrange the handover?',
        ],
      },
      {
        id: 'maintenance',
        title: 'Report a non-urgent repair',
        tip: 'Use the building’s designated maintenance channel. For urgent damage, use the emergency maintenance contact immediately.',
        fi: [
          'Vikailmoitus – [osoite ja asunnon numero]',
          'Asunnossani on seuraava vika: [kuvaus]. Huomasin sen [päivämäärä]. Voisitteko vahvistaa, että ilmoitus on tullut perille, ja sopia kanssani huoltokäynnin ajankohdasta etukäteen?',
        ],
        en: [
          'Maintenance request – [address and flat number]',
          'There is a problem in my flat: [description]. I noticed it on [date]. Could you confirm receipt of this report and arrange a time with me before visiting?',
        ],
      },
    ],
  },
  {
    id: 'work',
    title: 'Work and pay',
    guide: '/resources/guide-employment-wages-conditions/',
    link: 'Pay and working conditions',
    examples: [
      {
        id: 'first-day',
        title: 'Confirm your first day at work',
        tip: 'Add a site or office name if your employer has several locations.',
        fi: [
          'Ensimmäinen työpäiväni – [päivämäärä]',
          'Aloitan työt [päivämäärä]. Mihin aikaan ja minne minun pitäisi saapua? Kenen luo menen, kun saavun? Tarvitsenko mukaan jotain erityistä?',
        ],
        en: [
          'My first day at work – [date]',
          'I start work on [date]. When and where should I arrive? Who should I ask for when I get there? Is there anything special I should bring?',
        ],
      },
      {
        id: 'interview',
        title: 'Confirm a job interview',
        tip: 'Check the time zone in the invitation if you are still outside Finland.',
        fi: [
          'Työhaastattelu – [tehtävä]',
          'Kiitos haastattelukutsusta. Ehdottamanne aika [päivä ja kellonaika Suomen aikaa] sopii minulle hyvin. Voisitteko vielä vahvistaa tapaamispaikan tai lähettää linkin etähaastatteluun?',
        ],
        en: [
          'Job interview – [role]',
          'Thank you for the interview invitation. The proposed time of [date and time in Finland] suits me well. Could you confirm the meeting place or send a link for a remote interview?',
        ],
      },
      {
        id: 'payslip',
        title: 'Ask payroll about a payslip',
        tip: 'Name the line on the payslip. Use your employer’s secure channel if they need to see the document.',
        fi: [
          'Kysymys palkkalaskelmasta – [kuukausi]',
          'Voisitteko auttaa minua tulkitsemaan palkkalaskelmaani? Haluaisin tietää, miten rivin “[rivin nimi]” summa on laskettu ja mitä ajanjaksoa se koskee.',
        ],
        en: [
          'Question about my payslip – [month]',
          'Could you help me understand my payslip? I would like to know how the amount on the line “[line name]” was calculated and which period it covers.',
        ],
      },
    ],
  },
  {
    id: 'appointments',
    title: 'School and appointments',
    guide: '/cities/',
    link: 'Multilingual services by city',
    examples: [
      {
        id: 'teacher',
        title: 'Arrange a chat with a teacher',
        tip: 'Use the school’s own messaging system. Keep private details for the meeting.',
        fi: [
          'Keskusteluaika',
          'Haluaisin keskustella kanssanne siitä, miten lapseni koulunkäynti on alkanut. Sopisiko teille lyhyt tapaaminen tai puhelu ensi viikolla? Voisimmeko keskustella englanniksi?',
        ],
        en: [
          'Time for a conversation',
          'I would like to talk with you about how my child has settled into school. Would a short meeting or phone call next week suit you? Could we speak in English?',
        ],
      },
      {
        id: 'daycare',
        title: 'Prepare for the first day of daycare',
        tip: 'Send this once you have a confirmed place. Check the reply for any arrangements for a shorter first day.',
        fi: [
          'Ensimmäinen päiväkotipäivä – [päivämäärä]',
          'Lapsemme aloittaa päiväkodissa [päivämäärä]. Mihin aikaan meidän kannattaa saapua ja mitä otamme mukaan? Onko päiväkotiin mahdollista tulla tutustumaan etukäteen?',
        ],
        en: [
          'First day of daycare – [date]',
          'Our child starts daycare on [date]. What time should we arrive and what should we bring? Could we visit the daycare centre in advance?',
        ],
      },
      {
        id: 'appointment',
        title: 'Ask to change an appointment',
        tip: 'Check the booking instructions and cancellation deadline first. Confirm the change with the service.',
        fi: [
          'Ajan siirtäminen – [päivämäärä ja kellonaika]',
          'Haluaisin siirtää varaamaani aikaa. Sopisiko uusi aika [päivä ja aika]? Jos ehdotukseni ei sovi, voisitteko tarjota toista aikaa? Pyydän vahvistamaan muutoksen kirjallisesti.',
        ],
        en: [
          'Rescheduling an appointment – [date and time]',
          'I would like to reschedule my appointment. Would [date and time] work? If my suggestion is unsuitable, could you offer another time? Please confirm the change in writing.',
        ],
      },
    ],
  },
  {
    id: 'online-orders',
    title: 'Online orders',
    guide: '/resources/guide-shopping-in-finland-online-shopping/',
    link: 'Delivery, customs and returns',
    examples: [
      {
        id: 'late-order',
        title: 'Follow up on a late delivery',
        tip: 'Choose a reasonable additional delivery period. Keep the original confirmation and the seller’s reply.',
        fi: [
          'Viivästynyt toimitus – tilaus [tilausnumero]',
          'Tilaukseni piti saapua [sovittu toimituspäivä], mutta en ole vielä saanut sitä. Pyydän toimittamaan tilauksen viimeistään [uusi määräpäivä]. Voisitteko vahvistaa toimituspäivän kirjallisesti?',
        ],
        en: [
          'Delayed delivery – order [order number]',
          'My order was due on [agreed delivery date], but I have not received it yet. Please deliver the order by [new deadline]. Could you confirm the delivery date in writing?',
        ],
      },
      {
        id: 'withdrawal',
        title: 'Cancel an online purchase',
        tip: 'For a whole order of goods when the right of withdrawal applies. Check the time limits and exceptions in the shopping guide first.',
        fi: [
          'Tilauksen peruuttaminen – [tilausnumero]',
          'Ilmoitan, että peruutan koko tilaukseni [tilausnumero]. Tilasin tuotteet [tilauspäivä] ja vastaanotin ne [vastaanottopäivä]. Pyydän vahvistamaan tämän ilmoituksen vastaanoton ja lähettämään palautusohjeet.',
        ],
        en: [
          'Notice of withdrawal – [order number]',
          'I am writing to withdraw from my entire order [order number]. I ordered the goods on [order date] and received them on [delivery date]. Please confirm receipt of this notice and send return instructions.',
        ],
      },
      {
        id: 'damage',
        title: 'Report a damaged item',
        tip: 'Describe what you found on arrival. Take photographs before discarding the packaging.',
        fi: [
          'Tuote saapui vaurioituneena – tilaus [tilausnumero]',
          'Vastaanotin tilaukseni [päivämäärä]. Tuote [tuotteen nimi] oli vaurioitunut seuraavasti: [kuvaus]. Miten ehdotatte asian ratkaisemista? Voitteko lähettää ohjeet mahdollisia valokuvia ja tuotteen palautusta varten?',
        ],
        en: [
          'Item arrived damaged – order [order number]',
          'I received my order on [date]. The item [item name] was damaged as follows: [description]. How do you propose to resolve this? Could you send instructions for providing photographs if needed and returning the item?',
        ],
      },
    ],
  },
]

export function exampleText(example: Example, language: 'fi' | 'en') {
  const fi = language === 'fi'
  const [subject, body] = example[language]
  return [
    (fi ? 'Aihe: ' : 'Subject: ') + subject,
    fi ? 'Hei,' : 'Hello,',
    body,
    fi ? 'Ystävällisin terveisin\n[oma nimi]' : 'Kind regards,\n[your name]',
  ].join('\n\n')
}

export function pairedText(example: Example) {
  return exampleText(example, 'fi') + '\n\n——\n\n' + exampleText(example, 'en')
}
