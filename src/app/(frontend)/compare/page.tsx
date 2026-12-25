import Image from 'next/image'
import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { articleImages } from '@/lib/article-images'
import { getComparisonGuides } from '@/lib/content'
import { displayDate } from '@/lib/display-date'
import { breadcrumbJsonLd, collectionPageJsonLd, socialMetadata } from '@/lib/seo'
import './comparisons.css'

export const dynamic = 'force-dynamic'
const meta = {
  path: '/compare/',
  title: 'Compare services in Finland in English',
  description:
    'Choose a provider, compare itemised quotes and write a clear request for moving, furnished accommodation, relocation or accounting services in Finland.',
}
export const metadata = socialMetadata(meta)

export default async function Comparisons() {
  const guides = await getComparisonGuides()
  return (
    <main id="main" className="comparison-index shell">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Compare services', path: meta.path },
          ]),
          collectionPageJsonLd({
            ...meta,
            name: meta.title,
            items: guides.map((g) => ({ name: g.title, path: '/resources/' + g.slug + '/' })),
          }),
        ]}
      />
      <header className="comparison-heading">
        <div>
          <p className="eyebrow">Compare services in Finland</p>
          <h1>
            What will it cost <em>you?</em>
          </h1>
        </div>
        <p>
          Get the same details from each provider, then put the quotes side by side. The calculators are free
          and your figures stay in your browser.
        </p>
      </header>
      <section aria-label="Comparison guides">
        {guides.map((guide, i) => {
          const path = '/resources/' + guide.slug + '/'
          const hero = guide.arrival?.hero
          const src = hero && typeof hero === 'object' && hero.url ? hero.url : articleImages[guide.slug]?.src
          return (
            <article className="comparison-entry" key={guide.id}>
              <div className="comparison-photo">
                {src && (
                  <Image src={src} fill alt="" priority={i === 0} sizes="(max-width:680px) 100vw, 33vw" />
                )}
              </div>
              <div>
                {guide.arrival?.checkedAt && (
                  <p className="eyebrow">Provider pages checked {displayDate(guide.arrival.checkedAt)}</p>
                )}
                <h2>
                  <Link href={path}>{guide.title}</Link>
                </h2>
                <p>{guide.description}</p>
                <div className="comparison-actions">
                  <Link href={path} className="button">
                    Read the guide <span aria-hidden="true">→</span>
                  </Link>
                  <Link href={path + '#compare'} className="text-link">
                    Compare prices
                  </Link>
                  <Link href={path + '#request'} className="text-link">
                    Write an enquiry
                  </Link>
                </div>
              </div>
            </article>
          )
        })}
        {!guides.length && (
          <p>
            Comparison guides are being updated. <Link href="/resources/">Browse practical guides</Link>.
          </p>
        )}
      </section>
      <section className="comparison-method" id="selection" aria-labelledby="selection-title">
        <div>
          <p className="eyebrow">Our approach</p>
          <h2 id="selection-title">How we choose providers</h2>
        </div>
        <div>
          <h3>What we check</h3>
          <p>
            We look for a clear service in Finland, information in English and a way to ask for a quote or
            check availability. We choose different types of service so you can compare what each includes.
            The check date covers the linked pages. We haven’t tested each service or confirmed availability
            for your dates.
          </p>
          <h3>How payment works</h3>
          <p>
            The editorial selection is unpaid. Paid listings appear separately under “Sponsored listings” with
            a label on each provider. Buying space does not change the editorial order, the questions we
            suggest or the calculation. The examples use fictional figures.
          </p>
          <h3>What happens to my enquiry?</h3>
          <p>
            Only you decide who gets a copy. Nothing is sent to a provider when you fill in a calculator or
            write a request. If you allow analytics, we count provider link clicks. See{' '}
            <Link href="/privacy/">privacy choices</Link>.
          </p>
          <h3>Spotted something wrong?</h3>
          <p>
            Send the guide link, the detail that changed and a public source to{' '}
            <a href="mailto:moi@expats.fi?subject=Comparison%20guide%20correction">moi@expats.fi</a>. Leave
            out contracts and personal documents.
          </p>
          <Link href="/partners/" className="text-link">
            Information for service providers →
          </Link>
        </div>
      </section>
    </main>
  )
}
