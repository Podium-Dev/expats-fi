import type { Metadata } from 'next'
import Link from 'next/link'

import { ContinueExploring } from '@/components/ContinueExploring'
import { HubStructuredData } from '@/components/HubStructuredData'
import { SectionHero } from '@/components/SectionHero'
import { settlingGuides } from '@/data/settling'
import { socialMetadata } from '@/lib/seo'
import './arrival-faq.css'

export const metadata: Metadata = socialMetadata({
  title: 'Moving to Finland: checklist and first 90 days',
  description: 'What to know before moving to Finland, from permits and rental deposits to documents. Then follow a step-by-step checklist for your first 90 days.',
  path: '/start-here/',
  image: '/images/heroes/start-here-central-station.webp',
})

const arrivalStages = [
  { number: '01', title: 'Before you arrive', detail: 'Your route, documents and first month’s budget', href: '#before-you-move' },
  { number: '02', title: 'The first two weeks', detail: 'Getting connected, registering and sorting your address', href: '/start-here/first-90-days-in-finland/#guide-section-2' },
  { number: '03', title: 'The first month', detail: 'Your first payday, banking, Kela and healthcare', href: '/start-here/first-90-days-in-finland/#guide-section-4' },
  { number: '04', title: 'By day 90', detail: 'Language, community, family and work', href: '/start-here/first-90-days-in-finland/#guide-section-6' },
] as const

const systems = [
  { label: 'Permission to stay', name: 'Migri', description: 'Residence permits, EU registration and immigration applications.', url: 'https://migri.fi/en/i-want-to-come-to-finland' },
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
        title="Moving to Finland? Start here."
        intro="Check what lets you live here, work out what you’ll need before payday and get your documents together. Already unpacking? Jump straight to your first few weeks."
        noteLabel="A wee tip"
        noteTitle="Keep your old SIM handy."
        noteBody="If your bank back home sends a code by text, check you can still receive it in Finland before cancelling your number."
        tone="dark"
        image={{ src: '/images/heroes/start-here-central-station.webp', position: 'center 47%' }}
      />

      <section className="shell family-stages" aria-labelledby="arrival-stages-heading">
        <div className="section-heading"><div><p className="eyebrow">Follow the timeline</p><h2 id="arrival-stages-heading">Your move, <em>step by step.</em></h2></div><p>Pick the stage you’re at, or <Link className="text-link" href="/start-here/first-90-days-in-finland/#checklist">open the printable 90-day checklist</Link>.</p></div>
        <div className="family-stage-grid">{arrivalStages.map((stage) => <Link href={stage.href} key={stage.number}><span>{stage.number}</span><strong>{stage.title}</strong><small>{stage.detail}</small><i aria-hidden="true">→</i></Link>)}</div>
      </section>

      <section className="shell arrival-faq" id="before-you-move" aria-labelledby="before-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Before you book</p><h2 id="before-heading">What to know before <em>moving to Finland</em></h2></div>
          <p>Two people starting the same job in Helsinki can have very different paperwork. Start with your citizenship, why you’re moving and how long you plan to stay. <Link className="text-link" href="/start-here/15-things-to-know-before-moving-to-finland/">15 things to know before moving to Finland →</Link></p>
        </div>
        <div className="arrival-faq__grid">
          <article>
            <h3>Which route applies to me?</h3>
            <p>A citizen of Sweden, Norway, Denmark or Iceland? Start with DVV. Other EU citizens and citizens of Switzerland or Liechtenstein should <a href="https://migri.fi/en/eu-citizen">check EU registration</a> for stays over three continuous months. Otherwise, check Migri’s work, study or family routes before booking. Each person’s citizenship matters.</p>
            <a className="text-link" href="https://migri.fi/i-want-to-come-to-finland">Find your route with Migri ↗</a>
          </article>
          <article>
            <h3>What should I bring?</h3>
            <p>Check the document list for your application. If you need a birth or marriage certificate, find out whether it needs a translation or legalisation while you’re still close to the office that issued it.</p>
            <Link className="text-link" href="/resources/guide-moving-to-finland-registration/">Check your registration paperwork →</Link>
          </article>
          <article>
            <h3>How much will I need before payday?</h3>
            <p>Add the deposit, first rent payment, temporary accommodation, food and transport. Ask when you’ll actually get paid. A job starting on the 1st won’t necessarily cover a deposit due the week before.</p>
            <Link className="text-link" href="/start-here/moving-to-finland-cost-calculator/#calculator">Calculate your moving budget →</Link>
            <br /><Link className="text-link" href="/start-here/cost-of-living-in-finland/">Will your salary cover monthly living costs? →</Link>
            <br /><Link className="text-link" href="/housing/finding-a-rental-home-in-finland/">Plan your first rental →</Link>
          </article>
          <article>
            <h3>Can I move without speaking Finnish?</h3>
            <p>You can get started in English in some jobs. Ask what language you’ll use with customers, not just what the team speaks in meetings.</p>
            <Link className="text-link" href="/start-here/moving-to-finland-without-speaking-finnish/">Getting by in English →</Link>
            <br /><Link className="text-link" href="/community/">Meet other expats and locals in Helsinki →</Link>
          </article>
          <article>
            <h3>Moving with children?</h3>
            <p>Start with the date you need childcare or a school place. You may need to apply while you’re still looking for a flat.</p>
            <Link className="text-link" href="/family/#moving-with-children">Plan a family move to Helsinki →</Link>
          </article>
          <article>
            <h3>Where can I get help in English?</h3>
            <p>Use InfoFinland for an overview. For an answer about your own tax card, go to Vero. For benefits, check with Kela. We’ve put the English links together so you can skip the guesswork.</p>
            <Link className="text-link" href="/resources/#newcomer-resources">Find resources for moving to Finland →</Link>
          </article>
        </div>
      </section>

      <section className="family-systems" aria-labelledby="arrival-systems-heading">
        <div className="shell section">
          <div className="section-heading family-systems__heading"><div><p className="eyebrow">Four separate decisions</p><h2 id="arrival-systems-heading">The offices are connected. <em>They are not interchangeable.</em></h2></div><p>An identity code is not a residence permit. A municipality of residence is not Kela approval. Knowing who owns each decision makes the entire move calmer.</p></div>
          <div className="family-system-grid">{systems.map((system) => <a href={system.url} target="_blank" rel="noreferrer" key={system.name}><small>{system.label}</small><strong>{system.name}</strong><p>{system.description}</p><span>Official starting point ↗</span></a>)}</div>
          <div className="family-maisa-tip"><span>Worth knowing</span><div><strong>Progress in one system does not always complete another.</strong><p>Keep the reference number, date and next action for every application. Ask each office whether you must contact the next one yourself.</p></div><Link href="/start-here/first-90-days-in-finland/">Open the full pathway →</Link></div>
        </div>
      </section>

      <section className="shell section family-guides" aria-labelledby="settling-guides-heading">
        <div className="section-heading"><div><p className="eyebrow">The properly useful guides</p><h2 id="settling-guides-heading">Start with the route, <em>then learn the digital keys.</em></h2></div><p>Plan your moving budget, work through your first 90 days and get set up with Finnish online services.</p></div>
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
