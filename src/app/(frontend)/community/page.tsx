import type { Metadata } from 'next'
import Link from 'next/link'

import { RelatedBusinesses } from '@/components/RelatedBusinesses'
import { HubStructuredData } from '@/components/HubStructuredData'
import { SectionHero } from '@/components/SectionHero'
import { communityGuides } from '@/data/community'
import { socialMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = socialMetadata({
  title: 'Expats in Helsinki: where to meet people and find groups',
  description: 'Meet other expats and locals in Helsinki through free newcomer activities, community houses, language cafés and family groups. See where to go and how to join.',
  path: '/community/',
  image: '/images/heroes/community-city-friends.webp',
})

const communityRoutes = [
  { number: '01', title: 'I have just arrived', detail: 'A first-month plan when you know nobody yet', href: '/community/where-to-start-when-you-know-nobody/' },
  { number: '02', title: 'I want to practise Finnish', detail: 'Language cafés and international communities', href: '/community/language-cafes-and-international-communities/' },
  { number: '03', title: 'I would rather do something', detail: 'Hobbies, sport, volunteering and work connections', href: '/community/hobbies-sport-volunteering-and-work-connections/' },
  { number: '04', title: 'I want to meet other families', detail: 'Playgrounds, family cafés and local routines', href: '/community/parents-families-and-meeting-locally/' },
  { number: '05', title: 'I could bring people together', detail: 'How to host a small, safe and welcoming meetup', href: '/community/how-to-host-a-small-meetup-safely/' },
] as const

const usefulDoorways = [
  { label: 'The Expats.fi community', name: 'Join the Facebook group', description: 'Ask a question, share something useful and meet other people building a life in Finland.', href: 'https://www.facebook.com/groups/1579279056393368', external: true },
  { label: 'Newcomer route', name: 'Friend Program', description: 'New to the capital region? Choose a one-to-one match, a small group or a larger event. Sign up for the activity itself. It’s free and you don’t need a membership.', href: 'https://ihhelsinki.fi/guidance-and-settling-in/friend-program/', external: true },
  { label: 'Close to home', name: 'Community houses', description: 'Find your nearest house on the city’s list. You can drop in just to have a look around. Groups and events are free for visitors.', href: 'https://www.hel.fi/en/decision-making/get-involved/support-and-collaboration/helsinkis-community-houses', external: true },
  { label: 'Practise speaking', name: 'Language cafés', description: 'Public and recurring Finnish conversation groups around Helsinki, with current organiser links.', href: '/learn-finnish/#practice', external: false },
  { label: 'Do something together', name: 'Sports and activities', description: 'Beginner-friendly clubs, free sessions, outdoor facilities and less obvious ways to join in.', href: '/sports/', external: false },
  { label: 'Help with something useful', name: 'Volunteer Helsinki', description: 'One-off and recurring opportunities across community, culture, nature and events.', href: 'https://vapaaehtoistoiminta.hel.fi/en/', external: true },
  { label: 'Parents and children', name: 'Family cafés', description: 'Free, informal MLL gatherings where children play and the adults get to meet another grown-up.', href: 'https://www.mll.fi/en/for-families/family-cafes/', external: true },
  { label: 'See what is on', name: 'Events in Helsinki', description: 'Current happenings, gatherings and useful local events with filters for cost and interest.', href: '/events/', external: false },
  { label: 'Find your people', name: 'Multicultural associations', description: 'A broad network of organisations built around culture, identity, interests and participation.', href: 'https://moniheli.fi/en/', external: true },
] as const

export default function CommunityPage() {
  return (
    <main id="main" className="family-hub">
      <HubStructuredData
        name="Expats in Helsinki: where to meet people and find groups"
        description="Guides to meeting people through newcomer programmes, language cafés, hobbies, volunteering, family groups and community events."
        path="/community/"
        items={communityGuides.map((guide) => ({ name: guide.title, path: `/community/${guide.slug}/` }))}
      />
      <SectionHero
        eyebrow="Expat community in Finland"
        title="Find your people in Helsinki."
        intro="New to Helsinki? Try International House Helsinki’s free Friend Program for a small group, pop into a neighbourhood community house or ask in our Facebook group who’s up for a coffee."
        noteLabel="Going on your own?"
        noteTitle="Ask this before you go."
        noteBody="“Hi, it’s my first time and I’m coming on my own. Who should I look for when I get there?”"
        image={{ src: '/images/heroes/community-city-friends.webp', position: 'center 42%' }}
      />

      <section className="family-systems" aria-labelledby="community-doorways-heading">
        <div className="shell section">
          <div className="section-heading family-systems__heading">
            <div><p className="eyebrow">Groups, clubs and meetups</p><h2 id="community-doorways-heading">Where can I meet other expats <em>in Helsinki?</em></h2></div>
            <p>If a room full of strangers sounds like hard work, pick something you’d happily do anyway. It’s a lot easier to chat when you’re both trying to figure out the rules of badminton.</p>
          </div>
          <div className="family-system-grid">
            {usefulDoorways.map((doorway) => (
              doorway.external
                ? <a href={doorway.href} target="_blank" rel="noreferrer" key={doorway.name} data-analytics-event="community_doorway_clicked" data-analytics-label={doorway.name}><small>{doorway.label}</small><strong>{doorway.name}</strong><p>{doorway.description}</p><span>Check the current details ↗</span></a>
                : <Link href={doorway.href} key={doorway.name}><small>{doorway.label}</small><strong>{doorway.name}</strong><p>{doorway.description}</p><span>Find a way in →</span></Link>
            ))}
          </div>
          <div className="family-maisa-tip">
            <span>Built by expats here</span>
            <div><strong>Find and support expat-owned businesses.</strong><p>Meet the people building cafés, studios, services and useful local businesses around Finland.</p></div>
            <Link href="/businesses/#business-directory">Open the business directory →</Link>
          </div>
        </div>
      </section>

      <section className="shell community-board-callout" aria-labelledby="community-board-callout-heading">
        <div><p className="eyebrow">The Expats.fi community board</p><h2 id="community-board-callout-heading">Ask the question that does not belong in <em>a guide.</em></h2><p>Compare neighbourhood notes, share a small win and get practical answers from people who are also making a life in Finland.</p><div className="community-board-callout__promises"><span>Post under a friendly alias</span><span>New accounts reviewed first</span><span>Real questions, practical answers</span></div></div>
        <div className="community-board-callout__actions"><Link className="button" href="/community/board/" data-analytics-event="community_board_opened" data-analytics-position="community_hub_callout">Open the community board →</Link><Link className="text-link" href="/community/rules/">How we keep it useful</Link></div>
      </section>

      <section className="shell family-stages" aria-labelledby="community-routes-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Start with your situation</p><h2 id="community-routes-heading">What would you like <em>to try?</em></h2></div>
          <p>You do not need to attend everything. Pick one route that fits your life, then give people enough time to recognise you.</p>
        </div>
        <div className="family-stage-grid">
          {communityRoutes.map((route) => <Link href={route.href} key={route.number}><span>{route.number}</span><strong>{route.title}</strong><small>{route.detail}</small><i aria-hidden="true">→</i></Link>)}
        </div>
      </section>

      <section className="shell section family-guides" aria-labelledby="community-guides-heading">
        <div className="section-heading">
          <div><p className="eyebrow">The Meet People guides</p><h2 id="community-guides-heading">Five honest routes <em>into community.</em></h2></div>
          <p>Each guide gives you somewhere real to begin, what to expect and the small next step that helps a room stop feeling full of strangers.</p>
        </div>
        <div className="family-guide-grid">
          {communityGuides.map((guide) => (
            <article className="family-guide-card" key={guide.slug}>
              <div><span>{guide.number}</span><small>{guide.label}</small></div>
              <h3><Link href={`/community/${guide.slug}/`}>{guide.title}</Link></h3>
              <p>{guide.summary}</p>
              {guide.tags && <div className="explore-card__tags">{guide.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}
              <Link className="text-link" href={`/community/${guide.slug}/`}>Open the guide <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>

      <RelatedBusinesses
        eyebrow="Community-minded businesses"
        title="Places where turning up can lead somewhere."
        intro="Some businesses become part of the social fabric too. These expat-owned spaces make room for conversation, creativity and meeting people naturally."
        categories={['Community spaces']}
        directoryCategory="Community spaces"
      />

      <section className="shell family-local-note">
        <div><p className="eyebrow">A quiet but important rule</p><h2>Community still needs boundaries.</h2></div>
        <p>Meet new people in public, control your own journey home and ask before sharing photographs or contact details. A friendly group should make room for privacy, different languages and a clear no.<br /><Link className="text-link" href="/community/how-to-host-a-small-meetup-safely/">Read the small meetup guide →</Link></p>
      </section>
    </main>
  )
}
