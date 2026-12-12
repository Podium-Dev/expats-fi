import type { Metadata } from 'next'
import Link from 'next/link'

import { ContinueExploring } from '@/components/ContinueExploring'
import { HubStructuredData } from '@/components/HubStructuredData'
import { SectionHero } from '@/components/SectionHero'
import { settlingGuides } from '@/data/settling'
import { socialMetadata } from '@/lib/seo'
import './arrival-faq.css'

export const metadata: Metadata = socialMetadata({
  title: 'Moving to Finland checklist: start here',
  description: 'A practical moving-to-Finland checklist covering what to prepare before arrival, then permits, DVV registration, banking, tax, Kela and healthcare.',
  path: '/start-here/',
  image: '/images/heroes/start-here-central-station.webp',
})

const arrivalStages = [
  { number: '01', title: 'Before you arrive', detail: 'Legal route, documents, money buffer and medication', href: '/start-here/first-90-days-in-finland/' },
  { number: '02', title: 'The first two weeks', detail: 'Daily life, Migri, DVV, your address and tax', href: '/start-here/first-90-days-in-finland/' },
  { number: '03', title: 'The first month', detail: 'Banking, identification, Kela, healthcare and home services', href: '/start-here/first-90-days-in-finland/' },
  { number: '04', title: 'By day 90', detail: 'Language, community, family, work and a routine that sticks', href: '/start-here/first-90-days-in-finland/' },
] as const

const systems = [
  { label: 'Permission to stay', name: 'Migri', description: 'Residence permits, EU registration and immigration applications.', url: 'https://migri.fi/en/permits-and-citizenship' },
  { label: 'Your official details', name: 'DVV', description: 'Personal data, identity code, address and municipality of residence.', url: 'https://dvv.fi/en/foreigner-registration' },
  { label: 'Tax and tax cards', name: 'Vero', description: 'Tax cards, tax residency, MyTax and working in Finland.', url: 'https://www.vero.fi/en/individuals/tax-cards-and-tax-returns/arriving_in_finland/' },
  { label: 'Benefits', name: 'Kela', description: 'Benefit eligibility, Kela cards and notifying Kela of your move.', url: 'https://www.kela.fi/moving-to-finland' },
] as const

const movingQuestions = [
  {
    question: 'I’ve just moved to Finland. What should I sort out first?',
    answer: 'Check what lets you stay in Finland and which registrations apply to you. Then book any appointments you’ll need, get your documents together and work through banking, tax and healthcare one at a time.',
    label: 'Follow the first 90 days checklist',
    href: '/start-here/first-90-days-in-finland/#checklist',
  },
  {
    question: 'Do I go to Migri or DVV?',
    answer: 'Migri handles residence permits and registration of EU citizens’ right of residence. DVV handles your registered personal details, address and municipality of residence. Nordic citizens use DVV rather than registering their right of residence with Migri.',
    label: 'Check your route with Migri',
    href: 'https://migri.fi/en/i-want-to-come-to-finland',
  },
  {
    question: 'Is a Finnish personal identity code the same as a municipality of residence?',
    answer: 'No. The identity code is your personal number in Finnish records. A municipality of residence is a separate registration that can affect access to local services. Having the code doesn’t mean you’ve been registered in a municipality.',
    label: 'Check what DVV can register for you',
    href: 'https://dvv.fi/en/foreigner-registration',
  },
  {
    question: 'Can I open a Finnish bank account while I’m waiting for my identity code?',
    answer: 'Ask the bank what it can accept in your situation before booking. A basic account and the online banking credentials you can use to identify yourself to public services are two different things. You may be able to open the account before the digital identification side is sorted.',
    label: 'See what to ask the bank about',
    href: '/start-here/digital-finland-survival-kit/',
  },
  {
    question: 'Do I get Kela benefits as soon as I move to Finland?',
    answer: 'Not automatically. Kela looks at your circumstances, including whether you live here permanently or work here, and each benefit has its own rules. A Finnish identity code or registered address isn’t a Kela decision.',
    label: 'Check Kela’s moving-to-Finland guidance',
    href: 'https://www.kela.fi/moving-to-finland',
  },
  {
    question: 'What’s a neuvola, and how do I ask for help in English?',
    answer: 'Neuvola is Finland’s maternity and child health clinic service. It’s where you go for pregnancy follow-ups and routine check-ups for young children. Ask your local clinic about English or interpreting when you first contact them.',
    label: 'Read our guide to neuvola in English',
    href: '/family/babies-and-neuvola/',
  },
] as const

export default function StartHerePage() {
  return (
    <main id="main" className="family-hub">
      <HubStructuredData
        name="Moving to Finland checklist"
        description="A practical moving-to-Finland checklist covering permits, registration, banking, tax, Kela, healthcare and the first 90 days."
        path="/start-here/"
        items={settlingGuides.map((guide) => ({ name: guide.title, path: `/start-here/${guide.slug}/` }))}
      />
      <SectionHero
        className="hub-hero--arrival"
        eyebrow="Start here"
        title="Your first months in Finland, without doing everything twice."
        intro="One calm route through the authorities, accounts and ordinary jobs that turn arriving in Finland into actually living here."
        noteLabel="Start here first"
        noteTitle="One job at a time."
        noteBody="Open the 90-day route, find the step that applies today and keep a note of what each office still needs."
        tone="dark"
        image={{ src: '/images/heroes/start-here-central-station.webp', position: 'center 47%' }}
      />

      <section className="shell family-stages" aria-labelledby="arrival-stages-heading">
        <div className="section-heading"><div><p className="eyebrow">Follow the timeline</p><h2 id="arrival-stages-heading">Do what matters now. <em>Let the rest wait.</em></h2></div><p>The exact route changes by citizenship and life situation, but the order below will stop six separate systems becoming one giant blur.</p></div>
        <div className="family-stage-grid">{arrivalStages.map((stage) => <Link href={stage.href} key={stage.number}><span>{stage.number}</span><strong>{stage.title}</strong><small>{stage.detail}</small><i aria-hidden="true">→</i></Link>)}</div>
      </section>

      <section className="family-systems" aria-labelledby="arrival-systems-heading">
        <div className="shell section">
          <div className="section-heading family-systems__heading"><div><p className="eyebrow">Four separate decisions</p><h2 id="arrival-systems-heading">The offices are connected. <em>They are not interchangeable.</em></h2></div><p>An identity code is not a residence permit. A municipality of residence is not Kela approval. Knowing who owns each decision makes the entire move calmer.</p></div>
          <div className="family-system-grid">{systems.map((system) => <a href={system.url} target="_blank" rel="noreferrer" key={system.name}><small>{system.label}</small><strong>{system.name}</strong><p>{system.description}</p><span>Official starting point ↗</span></a>)}</div>
          <div className="family-maisa-tip"><span>Worth knowing</span><div><strong>Progress in one system does not always complete another.</strong><p>Keep the reference number, date and next action for every application. Ask each office whether you must contact the next one yourself.</p></div><Link href="/start-here/first-90-days-in-finland/">Open the full pathway →</Link></div>
        </div>
      </section>

      <section className="shell section family-guides" aria-labelledby="settling-guides-heading">
        <div className="section-heading"><div><p className="eyebrow">The properly useful guides</p><h2 id="settling-guides-heading">Start with the route, <em>then learn the digital keys.</em></h2></div><p>Both guides are designed to be followed, bookmarked and returned to as each new piece comes online.</p></div>
        <div className="family-guide-grid">{settlingGuides.map((guide) => <article className="family-guide-card" key={guide.slug}><div><span>{guide.number}</span><small>{guide.label}</small></div><h3><Link href={`/start-here/${guide.slug}/`}>{guide.title}</Link></h3><p>{guide.summary}</p><Link className="text-link" href={`/start-here/${guide.slug}/`}>Open the guide <span aria-hidden="true">→</span></Link></article>)}</div>
      </section>

      <section className="family-real-life" aria-labelledby="arrival-habits-heading">
        <div className="shell family-real-life__inner"><div className="family-real-life__copy"><p className="eyebrow">The habits that help</p><h2 id="arrival-habits-heading">You do not need to sort everything in your <em>first week.</em></h2><p>Finland will still be here if the bank appointment takes another week. Keep moving one dependency at a time.</p></div><ol className="family-real-life__list"><li><span>01</span><div><strong>Book scarce appointments early.</strong><p>You can keep researching while the appointment date approaches.</p></div></li><li><span>02</span><div><strong>Use one exact version of your name.</strong><p>Match your identity document unless an authority tells you otherwise.</p></div></li><li><span>03</span><div><strong>Keep a tiny application timeline.</strong><p>Date, office, reference number, missing item and next follow-up.</p></div></li><li><span>04</span><div><strong>Do not share bank credentials.</strong><p>Use proper authorisations when a partner or trusted person helps.</p></div></li><li><span>05</span><div><strong>Build one recurring human routine.</strong><p>A class, club, café or group helps the country feel like somewhere you live.</p></div></li></ol></div>
      </section>

      <section id="moving-to-finland-questions" className="shell section arrival-faq" aria-labelledby="arrival-faq-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Quick answers</p><h2 id="arrival-faq-heading">Moving to Finland? <em>Start with these questions.</em></h2></div>
          <p>For when you just want to know what to do next, without opening twelve tabs.</p>
        </div>
        <div className="arrival-faq__grid">
          {movingQuestions.map(({ question, answer, label, href }) => (
            <article key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
              {href.startsWith('/') ? <Link className="text-link" href={href}>{label} <span aria-hidden="true">→</span></Link> : <a className="text-link" href={href}>{label} <span aria-hidden="true">↗</span></a>}
            </article>
          ))}
        </div>
      </section>

      <ContinueExploring
        title="Once the paperwork starts behaving, build a life around it."
        intro="The admin is only the beginning. Pick the next part that would make Finland feel easier this week."
        links={[
          { eyebrow: 'Language', title: 'Start learning Finnish', description: 'Free resources, proper courses and friendly places to practise in Helsinki.', href: '/learn-finnish/' },
          { eyebrow: 'Family', title: 'Sort family life', description: 'Healthcare, daycare, schools, support and the practical systems around them.', href: '/family/' },
          { eyebrow: 'Work and money', title: 'Understand jobs, tax and pay', description: 'Plain-English guides for the financial side of getting established.', href: '/resources/?category=Work%20%26%20money#resource-library' },
        ]}
      />
    </main>
  )
}
