import test from 'node:test'
import assert from 'node:assert/strict'
import type { Article } from '../src/payload-types'
import { missingGuideFields } from '../src/lib/guide-preview'
import { coverFor } from '../src/lib/article-cover'

test('incomplete saved comparisons give editors an actionable list', () => {
  assert.deepEqual(missingGuideFields({} as Article), [
    'Title',
    'Description',
    'Opening content',
    'Comparison guide',
  ])
  const content = { root: { children: [{ type: 'paragraph' }] } }
  const sample = {
    title: 'Moving',
    description: 'Compare quotes',
    content,
    arrival: {
      glossaryLabel: 'Vocabulary',
      glossaryTitle: 'Terms',
      words: [{ finnish: 'muutto', english: 'move' }],
      providersTitle: 'Providers',
      providersIntro: 'Our shortlist',
      calculatorTitle: 'Costs',
      requestTitle: 'Get a quote',
      requestText: 'What is included?',
      checksTitle: 'Before booking',
      questions: [{ question: 'What is included?', answer: content }],
      nextTitle: 'Next',
      links: [{ label: 'Home', href: '/' }],
    },
  } as Article
  assert.deepEqual(missingGuideFields(sample), [])
  const broken = {
    ...sample,
    arrival: {
      ...sample.arrival!,
      words: [],
      questions: [{ question: '', answer: sample.content }],
      links: [{ label: 'Incomplete', href: '//example.org' }],
    },
  }
  assert.deepEqual(missingGuideFields(broken), ['Glossary', 'Questions and answers', 'Next steps and links'])
})

test('draft previews and public articles resolve the same cover override and fallback', () => {
  const article = { slug: 'guide-moving-to-finland-international-movers' } as Article
  const fallback = coverFor(article)
  assert.ok(fallback?.src.startsWith('/images/'))
  const hero = { url: '/api/media/file/cover.jpg', alt: 'Boxes' }
  assert.deepEqual(coverFor({ ...article, arrival: { hero } } as Article), { src: hero.url, alt: hero.alt })
  assert.deepEqual(coverFor({ ...article, arrival: { hero: 42 } } as Article), fallback)
})
