import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { EmailActions } from '@/components/EmailActions'
import {
  emailTopics,
  emailPath,
  emailTitle,
  emailIntro,
  exampleText,
  pairedText,
} from '@/data/finnish-emails'
import { breadcrumbJsonLd, collectionPageJsonLd, socialMetadata } from '@/lib/seo'
import './emails.css'

export const metadata = socialMetadata({
  title: emailTitle,
  description: emailIntro,
  path: emailPath,
  image: '/images/heroes/learn-finnish-class.webp',
})

const items = emailTopics.flatMap(({ examples }) =>
  examples.map(({ id, title }) => ({ name: title, path: emailPath + '#' + id })),
)

export default function EverydayEmails() {
  return (
    <main id="main" className="shell mail-guide">
      <JsonLd
        data={[
          collectionPageJsonLd({ name: emailTitle, description: emailIntro, path: emailPath, items }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Learn Finnish', path: '/learn-finnish/' },
            { name: emailTitle, path: emailPath },
          ]),
        ]}
      />
      <header className="mail-intro">
        <div>
          <p className="eyebrow">
            <Link href="/learn-finnish/">Learn Finnish</Link> · {items.length} examples
          </p>
          <h1>
            Finnish email templates <em>for everyday life</em>
          </h1>
          <p>{emailIntro}</p>
        </div>
        <div className="mail-key">
          <h2>Before you send</h2>
          <p>
            Move the first line, <strong lang="fi">Aihe</strong>, into the subject field. Replace each
            [bracket] in your email app.
          </p>
          <p>
            <strong lang="fi">Hei</strong> means hello. <strong lang="fi">Ystävällisin terveisin</strong> is a
            polite way to sign off.
          </p>
          <p>Keep personal identity codes, banking details and medical information out of ordinary email.</p>
        </div>
      </header>
      <nav className="quick-links" aria-label="Email topics">
        {emailTopics.map(({ id, title }) => (
          <a key={id} href={'#' + id}>
            {title}
          </a>
        ))}
      </nav>
      {emailTopics.map(({ id, title, examples, guide, link }, index) => (
        <section key={id} id={id} className="mail-topic">
          <div className="mail-topic__intro">
            <h2>{title}</h2>
            <Link className="text-link" href={guide}>
              {link} →
            </Link>
          </div>
          {examples.map((example, i) => (
            <details key={example.id} id={example.id} open={index === 0 && i === 0}>
              <summary>{example.title}</summary>
              <p>{example.tip}</p>
              <div className="mail-example">
                <div>
                  <h3 lang="fi">Suomeksi</h3>
                  <p lang="fi">{exampleText(example, 'fi')}</p>
                </div>
                <div>
                  <h3>In English</h3>
                  <p>{exampleText(example, 'en')}</p>
                </div>
              </div>
              <EmailActions id={example.id} finnish={exampleText(example, 'fi')} pair={pairedText(example)} />
            </details>
          ))}
        </section>
      ))}
      <footer>
        <h2>Ask for a reply in English</h2>
        <p>
          Before signing off, add <strong lang="fi">“Voisitteko vastata englanniksi?”</strong> That means
          “Could you reply in English?”
        </p>
        <Link className="text-link" href="/learn-finnish/#practice">
          Practise at a language café →
        </Link>
      </footer>
    </main>
  )
}
