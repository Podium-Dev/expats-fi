import Link from 'next/link'
import type { Article } from '@/payload-types'
import { correctionEmail, guideReferences } from '@/lib/guide-references'
import './guide-references.css'

export function GuideReferences({
  slug,
  body,
  first,
}: {
  slug: string
  body: Article['content']
  first?: { url: string; label: string }
}) {
  const references = guideReferences(body, first)
  return (
    <footer id="guide-references" className="guide-references">
      {references.length > 0 && (
        <details>
          <summary>External links in this guide ({references.length})</summary>
          <ul>
            {references.map(({ href, label, host }) => (
              <li key={href}>
                <a href={href}>{label}</a>
                {label !== host && <span>{host}</span>}
              </li>
            ))}
          </ul>
        </details>
      )}
      <p>
        Has something changed? <a href={correctionEmail(slug)}>Suggest a correction</a> and include a link we
        can check. Leave out personal documents.
      </p>
      <Link href="/about/#editorial-standards">How we check information →</Link>
    </footer>
  )
}
