'use client'

import Link from 'next/link'
import Script from 'next/script'
import { useEffect, useRef, useSyncExternalStore } from 'react'

import { AnalyticsEvents } from '@/components/AnalyticsEvents'

import {
  privacySnapshot,
  storePrivacyChoice,
  type PrivacyChoice,
  type PrivacySnapshot,
} from '@/lib/privacy-choice'

const privacyChoiceEvent = 'expats-fi-privacy-choice-changed'

function clearAnalyticsCookies() {
  if (typeof document === 'undefined') return
  try {
    const names = document.cookie
      .split(';')
      .map((cookie) => cookie.split('=')[0]?.trim())
      .filter(
        (name) => name && (name === '_ga' || name === '_gid' || name === '_gat' || name.startsWith('_ga_')),
      )
    for (const name of names) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.expats.fi; SameSite=Lax`
    }
  } catch {
    // A storage-restricted document can also deny cookie access.
  }
}

function saveChoice(choice: PrivacyChoice) {
  storePrivacyChoice(choice)
  window.dispatchEvent(new CustomEvent(privacyChoiceEvent))
}

function subscribeToPrivacyChoice(onStoreChange: () => void) {
  window.addEventListener(privacyChoiceEvent, onStoreChange)
  window.addEventListener('storage', onStoreChange)
  return () => {
    window.removeEventListener(privacyChoiceEvent, onStoreChange)
    window.removeEventListener('storage', onStoreChange)
  }
}

function usePrivacyChoice() {
  return useSyncExternalStore<PrivacySnapshot>(subscribeToPrivacyChoice, privacySnapshot, () => 'loading')
}

export function PrivacyConsent() {
  const choice = usePrivacyChoice()
  const hadAnalytics = useRef(false)
  useEffect(() => {
    if (choice === 'loading') return
    const wasEnabled = hadAnalytics.current
    hadAnalytics.current = choice === 'analytics'
    if (choice === 'analytics') return
    clearAnalyticsCookies()
    // Unmounting the React component cannot unload an already executed script.
    // Refresh previously opted-in tabs when consent is withdrawn in this tab or another.
    if (wasEnabled) window.location.reload()
  }, [choice])

  return (
    <>
      {choice === 'analytics' && (
        <>
          {process.env.NODE_ENV === 'production' && (
            <>
              <Script
                src="https://analytics.podium.dev/api/script.js"
                data-site-id="98fd41b83b7e"
                strategy="afterInteractive"
              />
              <Script
                src="https://www.googletagmanager.com/gtag/js?id=G-CB5QYGM914"
                strategy="afterInteractive"
              />
              <Script id="google-analytics" strategy="afterInteractive">
                {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-CB5QYGM914', { anonymize_ip: true });
            `}
              </Script>
            </>
          )}
          <AnalyticsEvents />
        </>
      )}

      {choice === 'unset' && (
        <section className="privacy-banner" aria-label="Privacy choices">
          <div>
            <strong>Your privacy, your call.</strong>
            <p>We use essential storage for sign-in. Optional analytics help us improve the guides.</p>
            <Link href="/privacy/">Read the privacy details</Link>
          </div>
          <div className="privacy-banner__actions">
            <button type="button" onClick={() => saveChoice('essential')}>
              Essential only
            </button>
            <button className="privacy-banner__accept" type="button" onClick={() => saveChoice('analytics')}>
              Allow analytics
            </button>
          </div>
        </section>
      )}
    </>
  )
}

export function PrivacyChoicePanel() {
  const choice = usePrivacyChoice()

  if (choice === 'unavailable')
    return (
      <div className="privacy-choice-panel" id="analytics-choice">
        <strong>Analytics are off</strong>
        <p>
          Browser storage is unavailable. You can still read the guides and use the comparison tools. To save
          a preference, enable site storage and reload this page.
        </p>
      </div>
    )
  if (choice === 'loading')
    return (
      <div className="privacy-choice-panel">
        <p>Loading your privacy choice…</p>
      </div>
    )

  return (
    <div className="privacy-choice-panel" id="analytics-choice">
      <p className="eyebrow">Your analytics choice</p>
      <strong>
        {choice === 'analytics'
          ? 'Analytics allowed'
          : choice === 'essential'
            ? 'Essential storage only'
            : 'No choice saved yet'}
      </strong>
      <p>
        Essential account and security storage always stays available. Analytics are optional and can be
        changed whenever you like.
      </p>
      <div>
        <button
          type="button"
          className={choice === 'essential' ? 'is-selected' : ''}
          onClick={() => saveChoice('essential')}
        >
          Essential only
        </button>
        <button
          type="button"
          className={choice === 'analytics' ? 'is-selected' : ''}
          onClick={() => saveChoice('analytics')}
        >
          Allow analytics
        </button>
      </div>
    </div>
  )
}
