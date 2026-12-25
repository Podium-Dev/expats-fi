import { lexicalEditor } from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

import { canManageContent } from '@/lib/admin-access'
import { guideKind, validDestination } from '@/lib/guide-listings'
import { publicPreview } from '@/lib/admin-preview'

const articleCategories = [
  'Immigration & permits',
  'Work & money',
  'Housing',
  'Health & wellbeing',
  'Getting around',
  'Family',
  'Everyday life',
]

export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    preview: (doc) => {
      if (doc.id && guideKind(typeof doc.slug === 'string' ? doc.slug : undefined)) {
        return '/guide-preview/' + doc.id + '/'
      }
      const url = publicPreview('/resources', '_status')(doc)
      const origin = process.env.NEXT_PUBLIC_SERVER_URL
      return url && origin && /^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin)
        ? new URL(new URL(url).pathname, origin).href
        : url
    },
  },
  access: {
    read: ({ req: { user } }) => canManageContent(user) || { _status: { equals: 'published' } },
    readVersions: ({ req: { user } }) => canManageContent(user),
    create: ({ req: { user } }) => canManageContent(user),
    update: ({ req: { user } }) => canManageContent(user),
    delete: ({ req: { user } }) => canManageContent(user),
  },
  versions: {
    drafts: {
      autosave: true,
      schedulePublish: true,
    },
    maxPerDoc: 20,
  },
  fields: [
    {
      name: 'reviewedAt',
      type: 'date',
      admin: { description: 'Set after checking the linked sources, independently of routine edits.' },
    },
    { name: 'reviewedBy', type: 'text', admin: { description: 'Public editorial credit' } },
    {
      name: 'officialLink',
      type: 'text',
      validate: (value: string | null | undefined) =>
        !value || /^https:\/\/[^\s]+$/.test(value) || 'Use an HTTPS link',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      access: { update: ({ doc }) => !guideKind(doc?.slug) },
      index: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      index: true,
      options: articleCategories,
      admin: { position: 'sidebar' },
    },
    {
      name: 'publishedAt',
      type: 'date',
      required: true,
      index: true,
      admin: {
        date: { pickerAppearance: 'dayAndTime' },
        position: 'sidebar',
      },
    },
    {
      name: 'readingMinutes',
      type: 'number',
      required: true,
      min: 1,
      admin: { position: 'sidebar' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor(),
      admin: {
        description: 'For comparison guides this is the introduction, including the opening heading.',
      },
      required: true,
    },
    {
      name: 'arrival',
      label: 'Comparison guide',
      type: 'group',
      admin: {
        condition: (data) => Boolean(guideKind(data.slug)),
        description:
          'Edit the opening copy in Content above. Manage individual listings, placement dates and paid visibility in Content → Guide providers.',
      },
      fields: [
        {
          name: 'hero',
          type: 'upload',
          relationTo: 'media',
          label: 'Override cover image',
          admin: { description: 'Leave blank to keep the original photograph.' },
        },
        { name: 'glossaryLabel', type: 'text', required: true, label: 'Glossary introduction' },
        { name: 'glossaryTitle', type: 'text', required: true },
        {
          name: 'words',
          type: 'array',
          required: true,
          minRows: 1,
          fields: [
            { name: 'finnish', type: 'text', required: true },
            { name: 'english', type: 'text', required: true },
          ],
        },
        { name: 'providersTitle', type: 'text', label: 'Provider section heading', required: true },
        {
          name: 'providersIntro',
          type: 'textarea',
          label: 'Provider introduction',
          required: true,
          admin: { description: 'Unpaid and sponsored labels appear automatically.' },
        },
        { name: 'checkedAt', type: 'date', label: 'Provider pages last checked' },
        { name: 'calculatorTitle', type: 'text', required: true },
        { name: 'requestTitle', type: 'text', required: true },
        {
          name: 'requestText',
          type: 'textarea',
          required: true,
          label: 'Questions to include in the enquiry',
          admin: {
            description:
              'Appears after the details supplied by the visitor. Separate paragraphs with a blank line.',
          },
        },
        { name: 'checksTitle', type: 'text', required: true, label: 'Questions section heading' },
        {
          name: 'questions',
          type: 'array',
          required: true,
          minRows: 1,
          fields: [
            { name: 'question', type: 'text', required: true },
            { name: 'answer', type: 'richText', editor: lexicalEditor(), required: true },
          ],
        },
        { name: 'nextTitle', type: 'text', required: true, label: 'Next steps heading' },
        {
          name: 'links',
          type: 'array',
          label: 'Next steps',
          required: true,
          minRows: 1,
          fields: [
            { name: 'label', type: 'text', required: true },
            {
              name: 'href',
              type: 'text',
              required: true,
              validate: (v: string | null | undefined) =>
                validDestination(v, true) || 'Enter a site path starting with / or an HTTPS address.',
            },
          ],
        },
      ],
    },
    {
      name: 'sourceUrl',
      type: 'text',
      admin: {
        description: 'Original URL retained for migration provenance.',
        position: 'sidebar',
      },
    },
  ],
}
