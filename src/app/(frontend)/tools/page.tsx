import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { getToolSources } from '@/lib/content'
import { breadcrumbJsonLd, collectionPageJsonLd, socialMetadata } from '@/lib/seo'
import { toolDirectory } from '@/lib/tool-directory'
import './tools.css'

export const dynamic = 'force-dynamic'
const meta = {
  path: '/tools/',
  title: 'Finland calculators, checklists and calendars in English',
  description:
    'Compare moving costs, check your tax card limit, calculate Finnish VAT and find downloadable lists for paperwork, work, housing and everyday life.',
}
export const metadata = socialMetadata(meta)

export default async function ToolsPage() {
  const { groups, lists } = toolDirectory(await getToolSources())
  const items = [...groups.flatMap((g) => g.items), ...lists]
  return (
    <main className="shell tools-index" id="main">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Tools and downloads', path: meta.path },
          ]),
          collectionPageJsonLd({
            ...meta,
            name: meta.title,
            items: items.map(({ name, path }) => ({ name, path })),
          }),
        ]}
      />
      <header className="tools-intro">
        <div>
          <p className="eyebrow">Practical help in English</p>
          <h1>
            Tools for life <em>in Finland.</em>
          </h1>
        </div>
        <div>
          <p>
            Check a price, compare a quote or take a list to your next appointment. These tools are free to
            use without an account.
          </p>
          <nav aria-label="Find a tool">
            {groups.map((g) => (
              <a href={'#' + g.id} key={g.id}>
                {g.title}
              </a>
            ))}
            {lists.length > 0 && <a href="#checklists">Checklists ({lists.length})</a>}
          </nav>
        </div>
      </header>
      <noscript>
        <p>Calculators need JavaScript. You can still read the worked examples and print the checklists.</p>
      </noscript>
      {groups.map((g, index) => (
        <section className="tools-section" id={g.id} key={g.id} aria-labelledby={g.id + '-heading'}>
          <h2 id={g.id + '-heading'}>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            {g.title}
          </h2>
          <ul>
            {g.items.map((entry) => (
              <li key={entry.path}>
                <Link
                  href={entry.path}
                  prefetch={false}
                  className={entry.interactive ? 'tool-js' : undefined}
                >
                  {entry.name} <span aria-hidden="true">→</span>
                </Link>
                {entry.interactive && (
                  <noscript>
                    <a href={entry.path.split('#')[0]}>{entry.name} guide →</a>
                  </noscript>
                )}
                <p>{entry.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {lists.length > 0 && (
        <section id="checklists" className="tools-lists" aria-labelledby="lists-title">
          <p className="eyebrow">Print or download</p>
          <h2 id="lists-title">Take a checklist with you</h2>
          <p>
            Open a list, tick what you have done and download a copy before leaving the page. For an empty
            copy, download it before ticking anything.
          </p>
          <ul>
            {lists.map((list) => (
              <li key={list.path}>
                <Link href={list.path} prefetch={false}>
                  {list.name} <span>{list.count} items</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p>
        Need help with a particular office? <Link href="/cities/">Find local services in your city</Link> or{' '}
        <Link href="/search/">search all guides</Link>.
      </p>
    </main>
  )
}
