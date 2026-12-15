import type { EditorialGuide } from './editorial-guide'

export const languageReviewed = '2026-12-15'
export const languageGuide: EditorialGuide = {
  slug: 'moving-to-finland-without-speaking-finnish',
  number: '05',
  label: 'Getting by in English',
  title: 'Can you move to Finland without speaking Finnish?',
  summary: 'Yes, you can get started in English. Check the language your job actually needs, your right to move and the support available where you’ll live.',
  goodFor: 'Anyone wondering whether to book the flight or finish a few more chapters of Finnish first.',
  tags: ['Work', 'English', 'Schools'],
  intro: [
    'Ordering a coffee in English is one thing. Ringing someone to ask why the keys to your new flat aren’t in the box they said they’d be in is quite another. Especially when you’re standing outside with two suitcases and a very tired four-year-old.',
    'You don’t have to solve every conversation before you get here. Think through an ordinary Tuesday instead. Who will you speak to at work? Who do you ring if your child is off school? Can you read the message telling you where to pick up a parcel?',
  ],
  keyFactsHeading: 'Three checks before you commit to the move',
  keyFacts: [
    'Check your own route with the Finnish Immigration Service (Migri). An employer using English doesn’t tell you whether you can live and work here.',
    'Ask the person managing your team which tasks need Finnish or Swedish from day one.',
    'Look up the municipality you’re moving to. Helsinki’s advice and school services below are local examples.',
  ],
  sections: [
    {
      title: 'Can I find a job in Finland with English alone?',
      paragraphs: [
        'Yes, in some roles. InfoFinland gives examples in IT, industry and international companies. Other roles need Finnish or Swedish, and some professions have formal qualification or language requirements. Two people with exactly the same job title can have very different working days.',
        'Take a customer support role. The team meeting might be in English, but who takes the phone calls? If you’re answering email for customers in Dublin, that could be a very different job from answering the phone for customers in Tampere.',
        'Try this before you write a whole application: “I’m comfortable working in English and I’ve just started learning Finnish. Which parts of the job would you need me to do in Finnish or Swedish in my first month?”',
      ],
    },
    {
      title: 'Where can I get help with a letter in Finnish?',
      paragraphs: [
        'Start with the sender. Look for a date, a reference number and a way to contact them through their own website. Ask what they need from you, when they need it and how to send it. If you have those three answers, you’re a fair way there.',
        'In Helsinki, Helsinki-info offers advice in English by phone and chat. If you can’t work out which city service you need, that’s a handy place to start. For a decision about your own application, go back to the office handling it.',
        'A translation app can help with a laundry room notice. For a lease or an official decision, ask the sender to explain anything unclear before you act. Keep personal details out of public groups.',
      ],
    },
    {
      title: 'What if my child doesn’t speak Finnish or Swedish?',
      paragraphs: [
        'In Helsinki, ask the city about preparatory education. It helps children build the Finnish or Swedish they’ll use at school. How it works depends on their age. This is different from asking for a place in an English-language school.',
        'Tell the school your child’s age, the languages they use, their last completed school year and when you expect to arrive. Ask how you’ll get messages from the teacher and whether an interpreter can join the first meeting.',
      ],
    },
    {
      title: 'Which Finnish phrases will I actually use?',
      paragraphs: [
        'Pick one conversation you keep having. If it’s the same person at daycare every morning, a hello and a quick question about the day will get a lot more use than a perfectly memorised list of kitchen utensils.',
      ],
      bullets: [
        'Voimmeko puhua englantia? Can we speak English?',
        'Voisitko puhua vähän hitaammin? Could you speak a little more slowly?',
        'Voisitko kirjoittaa sen? Could you write that down?',
        'Mihin mennessä? By when?',
      ],
    },
  ],
  insiderTips: [
    'Save your street name and postcode on your phone. Showing someone the address is absolutely fine.',
    'Keep the Finnish name of the service beside the English one. It’s often the Finnish name you’ll see on the door.',
    'Ask a local library about a language café. Take one sentence you’d like to practise this week.',
  ],
  resources: [
    { title: 'Moving to Finland', source: 'Migri', description: 'Check the route for your circumstances.', url: 'https://migri.fi/i-want-to-come-to-finland' },
    { title: 'Language and qualification requirements', source: 'InfoFinland', description: 'How requirements vary by field.', url: 'https://infofinland.fi/en/work-and-enterprise/finnish-working-life/language-skills-and-qualification-requirements' },
    { title: 'English-speaking jobs', source: 'Work in Finland', description: 'Search current vacancies.', url: 'https://www.workinfinland.com/en/wif/open-jobs/' },
    { title: 'Helsinki-info', source: 'City of Helsinki', description: 'Multilingual advice.', url: 'https://www.hel.fi/en/decision-making/contact-the-city-of-helsinki/advisory-services/helsinki-info' },
    { title: 'Preparatory education', source: 'City of Helsinki', description: 'School language support.', url: 'https://www.hel.fi/en/childhood-and-education/comprehensive-education/enrolling-and-applying-to-school/preparatory-education' },
  ],
}
