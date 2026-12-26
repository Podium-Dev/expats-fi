import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import type { guideOutline } from '@/lib/guide-outline'
import './guide-outline.css'

type Outline = ReturnType<typeof guideOutline>

export function sectionLinks({ anchors }: Outline): JSXConvertersFunction {
  return ({ defaultConverters }) => ({
    ...defaultConverters,
    heading: ({ node, nodesToJSX }) => {
      const Heading = node.tag
      const id = anchors.get(node)
      return (
        <Heading id={id} tabIndex={id ? -1 : undefined}>
          {nodesToJSX({ nodes: node.children })}
        </Heading>
      )
    },
  })
}

export function GuideOutline({ sections }: Pick<Outline, 'sections'>) {
  if (sections.length < 3) return null
  return (
    <details className="guide-outline">
      <summary>
        In this guide <span>{sections.length} sections</span>
      </summary>
      <nav aria-label="In this guide">
        <ol>
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a href={'#' + id}>{label}</a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  )
}
