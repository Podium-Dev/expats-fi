import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import type { BusinessSubmission } from '@/payload-types'

export async function getMemberSubmissions(
  memberId: string | number,
  payload?: Payload,
): Promise<Array<BusinessSubmission & { clicks?: string }>> {
  const cms = payload || (await getPayload({ config }))
  const result = await cms.find({
    collection: 'business-submissions',
    depth: 0,
    limit: 50,
    pagination: false,
    overrideAccess: true,
    sort: '-createdAt',
    where: { submittedBy: { equals: memberId } },
  })
  if (!result.docs.length) return []
  const listings = await cms.find({
    collection: 'businesses',
    depth: 0,
    pagination: false,
    overrideAccess: true,
    where: { and: [{ sourceSubmission: { in: result.docs.map((s) => s.id) } }, { status: { equals: 'published' } }] },
  })
  return result.docs.map((submission) => {
    const listing = listings.docs.find((b) => b.sourceSubmission === submission.id)
    return {
      ...submission,
      clicks: listing
        ? (listing.contactClicks ?? 0) +
          ' contact clicks · ' +
          (listing.websiteClicks ?? 0) +
          ' website clicks since tracking began'
        : undefined,
    }
  })
}
