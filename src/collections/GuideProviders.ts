import type { CollectionConfig } from 'payload'
import { canManageContent } from '@/lib/admin-access'
import { guideSlugs, validDay, validDestination, placementState } from '@/lib/guide-listings'
import type { GuideProvider } from '@/payload-types'

export const GuideProviders: CollectionConfig = {
  slug: 'guide-providers',
  labels: { singular: 'Guide provider', plural: 'Guide providers' },
  admin: {
    group: 'Content',
    useAsTitle: 'name',
    preview: (doc) => (doc.id ? '/placement-preview/' + doc.id + '/' : null),
    defaultColumns: ['name', 'guide', 'displayState', 'position', '_status'],
    description:
      'One listing per provider and guide. Save a draft and choose Preview to check a date before publishing. Sponsored listings appear separately, only during their booked dates. Draft changes leave the last published version in place.',
  },
  defaultSort: 'position',
  access: {
    read: ({ req }) => canManageContent(req.user),
    readVersions: ({ req }) => canManageContent(req.user),
    create: ({ req }) => canManageContent(req.user),
    update: ({ req }) => canManageContent(req.user),
    delete: ({ req }) => canManageContent(req.user),
  },
  versions: { drafts: true, maxPerDoc: 20 },
  fields: [
    {
      name: 'guide',
      type: 'relationship',
      relationTo: 'articles',
      required: true,
      index: true,
      filterOptions: { slug: { in: Object.values(guideSlugs) } },
    },
    { name: 'name', type: 'text', required: true, maxLength: 85 },
    { name: 'focus', label: 'Best suited to', type: 'text', required: true, maxLength: 110 },
    { name: 'description', type: 'textarea', required: true, maxLength: 600 },
    {
      name: 'ask',
      label: 'Question for the reader to ask',
      type: 'textarea',
      required: true,
      maxLength: 300,
    },
    {
      name: 'url',
      label: 'Button destination',
      type: 'text',
      required: true,
      validate: (v: string | null | undefined) => validDestination(v) || 'Enter a full HTTPS URL.',
    },
    { name: 'buttonLabel', label: 'Button label', type: 'text', required: true, maxLength: 32 },
    {
      name: 'detailsUrl',
      label: 'Optional service details link',
      type: 'text',
      validate: (v: string | null | undefined) => !v || validDestination(v) || 'Enter a full HTTPS URL.',
    },
    {
      name: 'placement',
      type: 'select',
      required: true,
      defaultValue: 'editorial',
      options: [
        { label: 'Editorial (unpaid)', value: 'editorial' },
        { label: 'Sponsored (paid)', value: 'sponsored' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Only choose sponsored for agreed paid placements. Expired listings stay hidden.',
      },
    },
    {
      name: 'startsOn',
      label: 'First sponsored day',
      type: 'text',
      required: true,
      admin: {
        position: 'sidebar',
        condition: (data) => data.placement === 'sponsored',
        placeholder: 'YYYY-MM-DD',
        description: 'Helsinki time, inclusive.',
      },
      validate: (v: string | null | undefined) => validDay(v) || 'Use a real date in YYYY-MM-DD format.',
    },
    {
      name: 'endsOn',
      label: 'Last sponsored day',
      type: 'text',
      required: true,
      admin: {
        position: 'sidebar',
        condition: (data) => data.placement === 'sponsored',
        placeholder: 'YYYY-MM-DD',
        description: 'Visible through this day in Helsinki.',
      },
      validate: (v: string | null | undefined, { siblingData }: { siblingData: unknown }) =>
        (validDay(v) && v >= ((siblingData as GuideProvider).startsOn || '')) ||
        'Enter YYYY-MM-DD on or after the first day.',
    },
    {
      name: 'position',
      type: 'number',
      required: true,
      min: 1,
      defaultValue: 10,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers come first within each section. Ties use alphabetical order.',
      },
    },
    {
      name: 'paused',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Tick and publish to hide this listing without losing the booking.',
      },
    },
    {
      name: 'displayState',
      label: 'Placement status and dates',
      type: 'text',
      virtual: true,
      admin: { hidden: false, readOnly: true, position: 'sidebar', disableListFilter: true },
      hooks: {
        afterRead: [
          ({ siblingData }) => {
            const row = siblingData as GuideProvider
            const state = placementState(row)
            if (row.placement !== 'sponsored' || !row.startsOn || !row.endsOn) return state
            return state + ' · ' + row.startsOn + ' – ' + row.endsOn
          },
        ],
      },
    },
    {
      name: 'internalNotes',
      label: 'Internal placement notes',
      type: 'textarea',
      admin: {
        description: 'For the editorial team only. Record the booking reference or renewal reminder here.',
      },
    },
  ],
}
