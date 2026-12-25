import { sql, type MigrateUpArgs } from '@payloadcms/db-postgres'
import { embassySeeds } from '../data/embassies'

// Source details are held in the Finnish Ministry for Foreign Affairs directory.
// These changes apply only to unchanged records from the original directory import.
const revised = [
  {
    code: 'BY',
    name: 'Embassy of the Republic of Belarus',
    city: 'Stockholm',
    host: 'Sweden',
    url: 'https://um.fi/representation-of-foreign-states-in-finland-or-in-the-nearest-country-to-finland/-/asset_publisher/eSWq5XE6v1DV/contactInfoOrganization/id/130744695',
    address: 'Vikdalsgränd 10A\n131 51 Nacka\nSweden',
    notes:
      'The embassy serving Finland is in Sweden. Confirm the appointment and visiting address with the mission before travelling to Nacka.',
  },
  {
    code: 'CD',
    name: 'Embassy of the Democratic Republic of the Congo',
    city: 'Stockholm',
    host: 'Sweden',
    url: 'https://um.fi/representation-of-foreign-states-in-finland-or-in-the-nearest-country-to-finland/-/asset_publisher/eSWq5XE6v1DV/contactInfoOrganization/id/131217076',
    address: 'Stjärnvägen 2, 7 fl.\nSweden',
    notes:
      'The Finnish directory lists the mission in Stockholm. The postal and visiting addresses differ. Check the directory before posting documents or planning a visit.',
  },
  {
    code: 'MC',
    name: 'Embassy of the Principality of Monaco',
    city: 'Monaco',
    host: 'Monaco',
    url: 'https://um.fi/representation-of-foreign-states-in-finland-or-in-the-nearest-country-to-finland/-/asset_publisher/eSWq5XE6v1DV/contactInfoOrganization/id/127879767',
    address:
      'Postal address only\nMinistère d’État\nPlace de la Visitation BP 522\nMC 98015 Monaco Cedex\nMonaco',
    notes:
      'The Finnish directory also lists an honorary consulate in Helsinki. Confirm which office can handle your enquiry and where to send documents.',
  },
]
export async function up({ payload, req, db }: MigrateUpArgs) {
  for (const entry of revised) {
    const original = embassySeeds.find((s) => s.countryCode === entry.code)
    const {
      docs: [current],
    } = await payload.find({
      collection: 'embassies',
      where: { countryCode: { equals: entry.code } },
      limit: 1,
      depth: 0,
      req,
    })
    if (
      !current ||
      !original ||
      current.sourceUrl !== original.sourceUrl ||
      current.notes !== original.notes ||
      (current.address ?? '') !== (original.address ?? '') ||
      current.missionName !== original.missionName ||
      current.city !== original.city ||
      current.hostCountry !== original.hostCountry ||
      current.representationType !== original.representationType ||
      current.phone ||
      current.website ||
      current.email ||
      Date.parse(current.lastVerifiedAt) !== Date.parse(original.lastVerifiedAt)
    ) {
      payload.logger.warn('Review the changed embassy listing for ' + entry.code)
      continue
    }
    await payload.update({
      collection: 'embassies',
      id: current.id,
      req,
      data: {
        representationType: 'non-resident-embassy',
        missionName: entry.name,
        city: entry.city,
        hostCountry: entry.host,
        sourceUrl: entry.url,
        address: entry.address,
        notes: entry.notes,
        lastVerifiedAt: '2026-12-25T10:00:00.000Z',
      },
    })
  }
  await db.execute(sql`
 UPDATE news_stories AS n SET sources=(
   SELECT jsonb_agg(CASE WHEN entry->>'url'='https://www.kela.fi/national-pensions-index'
     THEN jsonb_set(entry, '{url}', to_jsonb('https://www.kela.fi/operations-national-pensions-index'::text))
     ELSE entry END ORDER BY pos)
   FROM jsonb_array_elements(n.sources) WITH ORDINALITY AS s(entry,pos)
 ), updated_at=now()
 WHERE slug='kela-benefit-index-changes-2027' AND sources @> '[{"url":"https://www.kela.fi/national-pensions-index"}]'::jsonb
 `)
}
export async function down() {
  // Keep the new public references. A rollback must not reinstate obsolete addresses.
}
