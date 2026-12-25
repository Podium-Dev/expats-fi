import test from 'node:test'
import assert from 'node:assert/strict'
import { privacyChoiceKey, privacySnapshot, storePrivacyChoice } from '../src/lib/privacy-choice'
import { trackAnalyticsEvent } from '../src/lib/analytics'

test('analytics requires a saved choice and stops immediately on a blocked read or failed opt-out write', () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'window')
  let blocked = false,
    full = false,
    count = 0
  const store = new Map<string, string>()
  try {
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      value: {
        gtag() {
          count++
        },
        get localStorage() {
          if (blocked) throw new Error('Storage disabled')
          return {
            getItem: (key: string) => store.get(key),
            setItem(key: string, value: string) {
              if (full) throw new Error('Full')
              store.set(key, value)
            },
            removeItem: (key: string) => store.delete(key),
          }
        },
      },
    })
    trackAnalyticsEvent('test')
    assert.equal(count, 0)
    storePrivacyChoice('analytics')
    trackAnalyticsEvent('test')
    assert.equal(count, 1)
    blocked = true
    assert.equal(privacySnapshot(), 'unavailable')
    trackAnalyticsEvent('test')
    assert.equal(count, 1)
    blocked = false
    full = true
    storePrivacyChoice('essential')
    assert.equal(store.has(privacyChoiceKey), false)
    assert.equal(privacySnapshot(), 'unavailable')
    trackAnalyticsEvent('test')
    assert.equal(count, 1)
  } finally {
    if (original) Object.defineProperty(globalThis, 'window', original)
    else Reflect.deleteProperty(globalThis, 'window')
  }
})
