import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

const slug = 'jeslor'
const verificationNotes = 'Managing partner Olivia Kumpula approved the directory copy on 9 December 2026.'

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const existing = await payload.find({
    collection: 'businesses',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    req,
    where: { slug: { equals: slug } },
  })

  if (existing.docs.length) return

  await payload.create({
    collection: 'businesses',
    overrideAccess: true,
    req,
    data: {
      name: 'Lakiasiaintoimisto Jeslor',
      slug,
      summary: 'Legal support for international residents, families and small businesses in Finland, from residence permits and employment contracts to family matters.',
      description: [
        'A letter from Migri, a new employment contract or a family matter can leave you with a very practical question: who do I talk to about this? Jeslor is a Finnish law firm that works with international residents, families and small businesses. Its team helps with residence permit applications and immigration appeals, employment contracts and workplace disputes, family matters such as divorce and child custody, and the legal side of setting up a business in Finland.',
        'Olivia Kumpula, the firm’s managing partner, also founded InterProFinland, an organisation that helps people who moved to Finland put their skills to use and find their footing in working life here.',
        'Jeslor has offices in Helsinki, Pori and Nokia and offers online consultations for clients across Finland. For legal enquiries, contact law@jeslor.fi or visit Jeslor’s legal services page.',
      ].join('\n\n'),
      categories: [{ label: 'Legal services' }],
      locations: ['Helsinki', 'Pori', 'Nokia', 'Online'].map((label) => ({ label })),
      address: 'Helsinki, Pori and Nokia · Online across Finland',
      website: 'https://jeslor.fi/law',
      email: 'law@jeslor.fi',
      status: 'published',
      featured: false,
      verificationStatus: 'reviewed',
      verifiedAt: '2026-12-09T06:31:38.000Z',
      verificationNotes,
    },
  })
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.delete({
    collection: 'businesses',
    overrideAccess: true,
    req,
    where: { and: [{ slug: { equals: slug } }, { verificationNotes: { equals: verificationNotes } }] },
  })
}
