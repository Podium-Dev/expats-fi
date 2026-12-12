import Link from 'next/link'
import { getCommunityPosts, getCommunityPostCommentCounts } from '@/lib/community'
export async function GuideDiscussion({ category }: { category: string }) {
  const topic = (
    {
      'Work & money': 'work-money',
      Housing: 'housing',
      Family: 'family',
      'Finnish language': 'finnish',
    } as Record<string, string>
  )[category]
  if (!topic) return null
  const posts = await getCommunityPosts({ topic, limit: 8 })
  const counts = await getCommunityPostCommentCounts(posts.map((p) => p.id))
  const active = posts.filter((p) => counts.get(p.id)).slice(0, 3)
  return (
    <section className="action-panel">
      <h2>Ask the community</h2>
      {active.map((p) => (
        <p key={p.id}>
          <Link href={'/community/board/' + p.slug + '/'}>{p.title}</Link> · {counts.get(p.id)} replies
        </p>
      ))}
      <Link href={'/community/board/?topic=' + topic + '#community-conversations'}>
        Browse {category.toLowerCase()} discussions →
      </Link>
    </section>
  )
}
