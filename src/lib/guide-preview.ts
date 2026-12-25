import type { Article } from '@/payload-types'
import { validDestination } from './guide-listings'

// Autosaved revisions can lack fields that are required for publication.
export function missingGuideFields(article: Article) {
  const guide = article.arrival
  const missing: string[] = []
  if (!article.title?.trim()) missing.push('Title')
  if (!article.description?.trim()) missing.push('Description')
  if (!article.content?.root?.children?.length) missing.push('Opening content')
  if (!guide) return [...missing, 'Comparison guide']
  if (
    !guide.glossaryLabel?.trim() ||
    !guide.glossaryTitle?.trim() ||
    !guide.words?.length ||
    guide.words.some((word) => !word?.finnish?.trim() || !word?.english?.trim())
  )
    missing.push('Glossary')
  if (!guide.providersTitle?.trim() || !guide.providersIntro?.trim()) missing.push('Provider introduction')
  if (!guide.calculatorTitle?.trim()) missing.push('Calculator title')
  if (!guide.requestTitle?.trim() || !guide.requestText?.trim()) missing.push('Enquiry template')
  if (
    !guide.checksTitle?.trim() ||
    !guide.questions?.length ||
    guide.questions.some((item) => !item?.question?.trim() || !item?.answer?.root?.children?.length)
  )
    missing.push('Questions and answers')
  if (
    !guide.nextTitle?.trim() ||
    !guide.links?.length ||
    guide.links.some((link) => !link?.label?.trim() || !validDestination(link.href, true))
  )
    missing.push('Next steps and links')
  return missing
}
