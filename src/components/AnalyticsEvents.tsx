'use client'

import { useReportWebVitals } from 'next/web-vitals'
import { useEffect } from 'react'

import { trackAnalyticsEvent } from '@/lib/analytics'

type TrackedElement = HTMLElement & {
  dataset: DOMStringMap & {
    analyticsEvent?: string
    analyticsLabel?: string
    analyticsPosition?: string
    analyticsSection?: string
  }
}

function trackElement(element: TrackedElement) {
  const eventName = element.dataset.analyticsEvent
  if (!eventName) return

  if ((eventName === 'business_contact_clicked' || eventName === 'business_website_clicked') && element.dataset.analyticsLabel) {
    void fetch('/api/directory-click/', {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        slug: element.dataset.analyticsLabel,
        kind: eventName === 'business_contact_clicked' ? 'contact' : 'website',
      }),
    }).catch(() => {})
  }
  trackAnalyticsEvent(eventName, {
    item_label: element.dataset.analyticsLabel,
    item_position: element.dataset.analyticsPosition,
    site_section: element.dataset.analyticsSection,
  })
}

function reportVital(metric: Parameters<typeof useReportWebVitals>[0] extends (m: infer T) => void ? T : never) {
  if (['LCP', 'INP', 'CLS'].includes(metric.name)) {
    const section = window.location.pathname.split('/')[1] || 'home'
    trackAnalyticsEvent('web_vital', {
      metric: metric.name,
      section,
      measurement: Math.round(metric.value * (metric.name === 'CLS' ? 1000 : 1)),
    })
  }
}
export function AnalyticsEvents() {
  useReportWebVitals(reportVital)
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target
      if (!(target instanceof Element)) return
      const tracked = target.closest<TrackedElement>('[data-analytics-event]')
      if (tracked && tracked.tagName !== 'FORM') trackElement(tracked)
    }

    function handleSubmit(event: SubmitEvent) {
      const form = event.target
      if (form instanceof HTMLFormElement && form.dataset.analyticsEvent) {
        trackElement(form as TrackedElement)
      }
    }

    document.addEventListener('click', handleClick)
    document.addEventListener('submit', handleSubmit)
    return () => {
      document.removeEventListener('click', handleClick)
      document.removeEventListener('submit', handleSubmit)
    }
  }, [])

  return null
}
