'use client'
import { useEffect } from 'react'
import { trackAnalyticsEvent } from '@/lib/analytics'
export function SearchMetrics({ count }: { count: number }) {
  useEffect(() => {
    trackAnalyticsEvent('search_results', {
      bucket: count === 0 ? 'empty' : count < 4 ? '1-3' : count < 10 ? '4-9' : '10+',
    })
    function click(event: MouseEvent) {
      const link = (event.target as Element).closest<HTMLAnchorElement>('.site-search-results a')
      if (!link) return
      const paths = [
        ...new Set(
          Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-search-results a'), (a) => a.href),
        ),
      ]
      trackAnalyticsEvent('search_result_clicked', {
        position: paths.indexOf(link.href) + 1,
        section: link.pathname.split('/')[1],
      })
    }
    document.addEventListener('click', click)
    return () => document.removeEventListener('click', click)
  }, [count])
  return null
}
