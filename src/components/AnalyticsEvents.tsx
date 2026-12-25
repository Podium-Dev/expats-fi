'use client'

import { useReportWebVitals } from 'next/web-vitals'
import { useEffect } from 'react'

import { privacySnapshot } from '@/lib/privacy-choice'
import { parseProviderClick } from '@/lib/provider-activity'
import { trackAnalyticsEvent } from '@/lib/analytics'

type TrackedElement = HTMLElement & {
  dataset: DOMStringMap & {
    analyticsEvent?: string
    analyticsLabel?: string
    analyticsPosition?: string
    analyticsSection?: string
  }
}

// Avoid accidental double taps within a page. Totals remain directional, never billable leads.
const recent = new Map<string, number>()

function trackElement(element: TrackedElement) {
  const eventName = element.dataset.analyticsEvent
  if (!eventName || privacySnapshot() !== 'analytics') return

  if (eventName === 'provider_opened') {
    const click = parseProviderClick({
      providerId: Number(element.dataset.providerId),
      guide: element.dataset.providerGuide,
      action: element.dataset.providerAction,
      placement: element.dataset.analyticsPosition,
    })
    if (!click) return
    const key = [eventName, click.providerId, click.placement, click.action].join(':')
    const now = Date.now()
    if (now - (recent.get(key) ?? 0) < 1500) return
    recent.set(key, now)
    void fetch('/api/provider-activity/', {
      method: 'POST',
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(click),
    }).catch(() => {})
  }

  if ((eventName === 'business_contact_clicked' || eventName === 'business_website_clicked') && element.dataset.analyticsLabel) {
    const key = [eventName, element.dataset.analyticsLabel, element.dataset.analyticsPosition].join(':')
    const now = Date.now()
    if (now - (recent.get(key) ?? 0) < 1500) return
    recent.set(key, now)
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
      else {
        const profile = target.closest<HTMLAnchorElement>('.arrival-opening a[href^="/businesses/"]')
        const slug = profile?.pathname.match(/^\/businesses\/([a-z0-9-]+)\/?$/)?.[1]
        if (slug) trackAnalyticsEvent('business_profile_opened', { item_label: slug, item_position: 'arrival_guide' })
      }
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
