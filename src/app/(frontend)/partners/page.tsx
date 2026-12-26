import Link from 'next/link'
import { SectionHero } from '@/components/SectionHero'
import { JsonLd } from '@/components/JsonLd'
import { getComparisonGuides } from '@/lib/content'
import { breadcrumbJsonLd, socialMetadata } from '@/lib/seo'
import { Provider } from '@/components/ProviderListings'
import { guideKind } from '@/lib/guide-listings'
import { previewLink, sponsorExamples } from '@/lib/sponsor-examples'
import '@/components/arrival-guide.css'
import '../compare/comparisons.css'
import './examples.css'

export const dynamic = 'force-dynamic'
export const metadata = socialMetadata({
  title: 'Sponsor a comparison guide on Expats.fi',
  description:
    'See how clearly labelled provider placements work, what readers see, what a report covers and how to enquire about a guide.',
  path: '/partners/',
  image: '/images/heroes/businesses-bookshop-owner.webp',
})

function enquiry(title: string) {
  const subject = encodeURIComponent('Guide sponsorship enquiry — ' + title)
  const body = encodeURIComponent(
    [
      'Hello Expats.fi,',
      'I’d like to discuss a sponsorship for ' + title + '.',
      'Business and website: ',
      'Service and area covered: ',
      'How customers can get help in English: ',
      'Public service or quote page: ',
      'Preferred dates: ',
      'Please send the available dates, price and reporting details.',
    ].join('\n\n'),
  )
  return 'mailto:moi@expats.fi?subject=' + subject + '&body=' + body
}

export default async function Partners({
  searchParams,
}: {
  searchParams: Promise<{ guide?: string | string[] }>
}) {
  const [guides, { guide: requested }] = await Promise.all([getComparisonGuides(), searchParams])
  const choices = guides.flatMap((guide) => {
    const kind = guideKind(guide.slug)
    return kind ? [{ guide, kind, example: sponsorExamples[kind] }] : []
  })
  const selected = choices.find(({ kind }) => kind === requested) ?? choices[0]
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Guide sponsorships', path: '/partners/' },
        ])}
      />
      <SectionHero
        eyebrow="Guide sponsorships"
        title="Reach people planning their move."
        intro="Give readers a direct route to your service while they compare the details of a move, a furnished stay or their first year in business."
        image={{ src: '/images/heroes/businesses-bookshop-owner.webp' }}
        noteLabel="Independent guides"
        noteTitle="Sponsorship is clearly marked."
        noteBody="Editorial coverage and calculator results remain independent."
      />
      <div className="shell comparison-index">
        {selected && (
          <section aria-labelledby="example-heading" id="example" className="partner-example">
            <p className="eyebrow">Preview a listing</p>
            <h2 id="example-heading">How would your service appear?</h2>
            <p>
              Choose your field to see an example in the guide layout. The company is fictional and the sample
              links are inactive.
            </p>
            <nav aria-label="Listing examples">
              {choices.map(({ kind, example }) => (
                <Link
                  key={kind}
                  href={previewLink(kind)}
                  aria-current={kind === selected.kind ? 'page' : undefined}
                >
                  {example.tab}
                </Link>
              ))}
            </nav>
            <div className="arrival-guide" data-nosnippet="">
              <div className="arrival-sponsors">
                <Provider
                  kind={selected.kind}
                  preview
                  row={{
                    id: 0,
                    name: 'Example company',
                    focus: selected.example.focus,
                    description: selected.example.description,
                    ask: selected.example.ask,
                    buttonLabel: selected.example.buttonLabel,
                    placement: 'sponsored',
                    url: '',
                    detailsUrl: '#',
                  }}
                />
              </div>
            </div>
            <div className="partner-example__next">
              <div>
                <h3>What to include in your enquiry</h3>
                <p>{selected.example.evidence}</p>
                <Link className="text-link" href={'/resources/' + selected.guide.slug + '/'}>
                  Read the guide →
                </Link>
              </div>
              <a
                className="button"
                href={enquiry(selected.guide.title)}
                aria-label={'Ask about this guide · ' + selected.example.tab}
                data-analytics-event="sponsorship_email_clicked"
                data-analytics-section={selected.kind}
                data-analytics-position="example"
              >
                Ask about this guide ↗
              </a>
            </div>
          </section>
        )}
        <section className="comparison-method">
          <div>
            <p className="eyebrow">What readers see</p>
            <h2>A labelled place in a relevant guide</h2>
          </div>
          <div>
            <p>
              A sponsored listing describes who your service suits, what you provide and a question the reader
              should ask. It links directly to your published service or quote page.
            </p>
            <p>
              We look for a clearly described service in Finland, English-language support and a working
              contact route. Send a public link so we can check those details. We agree dates, wording and
              price before anything is booked.
            </p>
            <h3>What you can measure</h3>
            <p>
              Reporting separates clicks on the main button from clicks on a service details link. Counts
              cover visitors who allow analytics and can include repeat visits. We cannot promise enquiries,
              sales, search rankings or a particular audience size.
            </p>
            <h3>What stays independent</h3>
            <p>
              Readers contact you directly. We do not pass on calculator entries or enquiry drafts. Sponsors
              cannot buy a recommendation or change editorial comparisons.{' '}
              <Link href="/compare/#selection">Read the selection criteria</Link>.
            </p>
          </div>
        </section>
        <section className="comparison-method" id="enquire">
          <div>
            <p className="eyebrow">Enquire by email</p>
            <h2>Which guide fits your service?</h2>
          </div>
          <div>
            <p>
              Choose a guide to open an email draft. Add your website, coverage and preferred dates, then send
              it when you’re ready. An enquiry doesn’t reserve a placement.
            </p>
            {guides.map((g) => (
              <div key={g.id} className="partner-guide">
                <Link href={'/resources/' + g.slug + '/'}>{g.title}</Link>
                <a
                  className="text-link"
                  href={enquiry(g.title)}
                  aria-label={'Enquire about ' + g.title}
                  data-analytics-event="sponsorship_email_clicked"
                  data-analytics-section={guideKind(g.slug) ?? undefined}
                  data-analytics-position="guide-list"
                >
                  Enquire ↗
                </a>
              </div>
            ))}
            <p>
              Prefer to write directly? Email <a href="mailto:moi@expats.fi">moi@expats.fi</a>.
            </p>
            <p>
              If you run an expat-owned business in Finland, you can also{' '}
              <Link href="/submit-business/">submit a free directory listing</Link>. Sponsorship is optional.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
