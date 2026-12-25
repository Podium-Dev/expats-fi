import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import type { Article, GuideProvider } from '@/payload-types'
import { ArrivalTools } from './ArrivalTools'
import type { ComparisonKind } from '@/lib/guide-listings'
import { RelocationTools } from './RelocationTools'
import { AccountantTools } from './AccountantTools'
import { ProviderListings } from './ProviderListings'
import { validDestination } from '@/lib/guide-listings'
import { demoteEmbeddedH1Headings } from '@/lib/rich-text'
import './arrival-guide.css'

function Copy({ data }: { data: Article['content'] }) {
  return <RichText data={demoteEmbeddedH1Headings(data) as SerializedEditorState} />
}

export function ArrivalGuide({
  kind,
  guide,
  content,
  providers,
  officialLink,
  preview = false,
}: {
  kind: ComparisonKind
  guide: NonNullable<Article['arrival']>
  content: Article['content']
  providers: GuideProvider[]
  officialLink?: string | null
  preview?: boolean
}) {
  const [providersLabel, requestLabel, checksLabel] = {
    accounts: ['Accounting services', 'Enquiry template', 'Before signing'],
    stay: ['Apartment providers', 'Enquiry template', 'Booking checks'],
    move: ['Moving companies', 'Inventory & quote request', 'Customs & delivery'],
    relocation: ['Relocation services', 'Ask HR', 'Package checks'],
  }[kind]
  return (
    <article className="arrival-guide">
      <nav aria-label="In this guide">
        {providers.length > 0 && <a href="#providers">{providersLabel}</a>}
        <a href="#compare">Compare costs</a>
        <a href="#request">{requestLabel}</a>
        <a href="#checks">{checksLabel}</a>
      </nav>
      <div className="arrival-opening">
        <div>
          <Copy data={content} />
          {officialLink && validDestination(officialLink) && <a href={officialLink}>Official guidance ↗</a>}
        </div>
        <aside>
          <p className="eyebrow">{guide.glossaryLabel}</p>
          <h3>{guide.glossaryTitle}</h3>
          <dl>
            {guide.words.map(({ finnish, english, id }) => (
              <div key={id || finnish}>
                <dt lang="fi">{finnish}</dt>
                <dd>{english}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
      {providers.length > 0 && (
        <section id="providers" className="arrival-providers">
          <h2>{guide.providersTitle}</h2>
          <p>{guide.providersIntro}</p>
          <p className="arrival-policy">
            <Link href="/compare/#selection">How we choose providers</Link>
            {' · '}
            <a
              href={
                'mailto:moi@expats.fi?subject=' +
                encodeURIComponent('Guide correction — ' + guide.providersTitle)
              }
            >
              Suggest a correction
            </a>
          </p>
          <ProviderListings providers={providers} kind={kind} preview={preview} />
        </section>
      )}
      {kind === 'accounts' ? (
        <AccountantTools
          calculatorTitle={guide.calculatorTitle}
          requestTitle={guide.requestTitle}
          requestText={guide.requestText}
        />
      ) : kind === 'relocation' ? (
        <RelocationTools
          calculatorTitle={guide.calculatorTitle}
          requestTitle={guide.requestTitle}
          requestText={guide.requestText}
        />
      ) : (
        <ArrivalTools
          kind={kind}
          calculatorTitle={guide.calculatorTitle}
          requestTitle={guide.requestTitle}
          requestText={guide.requestText}
        />
      )}
      <section className="arrival-faq" id="checks">
        <h2>{guide.checksTitle}</h2>
        {guide.questions.map(({ id, question, answer }, i) => (
          <details key={id || question} open={i === 0}>
            <summary>{question}</summary>
            <Copy data={answer} />
          </details>
        ))}
      </section>
      <div className="arrival-next">
        <p className="eyebrow">Next on your list</p>
        <h2>{guide.nextTitle}</h2>
        {guide.links
          .filter((link) => validDestination(link.href, true))
          .map(({ id, label, href }) => (
            <Link key={id || href} href={href}>
              {label} →
            </Link>
          ))}
      </div>
    </article>
  )
}
