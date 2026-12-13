import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { septemberThirteenStories } from '../data/news-september-thirteen'

const original = septemberThirteenStories[0]
const url = 'https://valtioneuvosto.fi/en/-/1410877/new-legislation-to-prevent-financial-difficulties-of-international-students-enters-into-force-in-april'
const summary = 'Update, 13 December 2026: The ministry now gives 5 April 2027 as the scheduled start for the amendments. They include a one-year wait before family members could apply based on a student’s residence in Finland, changes to how income requirements are set and evidence of language skills. Schools would still take the lead on language checks. The October timetable in the September report below is historical. Check Migri guidance for your own application before making travel plans.'

async function update({ payload, req }: MigrateUpArgs | MigrateDownArgs, reverse: boolean) {
  const { docs: [story] } = await payload.find({
    collection: 'news-stories', req, overrideAccess: true, limit: 1,
    where: { slug: { equals: original.slug } },
  })
  if (!story || story.practicalSummary !== (reverse ? summary : original.practicalSummary)) return
  if (!Array.isArray(story.sources)) return
  const rest = story.sources.filter(source => typeof source !== 'object' || !source || !('url' in source) || source.url !== url)
  await payload.update({
    collection: 'news-stories', req, overrideAccess: true, id: story.id,
    data: {
      practicalSummary: reverse ? original.practicalSummary : summary,
      sources: reverse ? rest : [{ name: 'Ministry of Economic Affairs and Employment: December timetable update', url }, ...rest],
    },
  })
}

export const up = (args: MigrateUpArgs) => update(args, false)
export const down = (args: MigrateDownArgs) => update(args, true)
