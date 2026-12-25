export const privacyChoiceKey = 'expats-fi-privacy-choice'
export type PrivacyChoice = 'analytics' | 'essential'
export type PrivacySnapshot = PrivacyChoice | 'loading' | 'unset' | 'unavailable'

let writeFailed = false

export function privacySnapshot(): PrivacySnapshot {
  if (typeof window === 'undefined') return 'loading'
  if (writeFailed) return 'unavailable'
  try {
    const value = window.localStorage.getItem(privacyChoiceKey)
    return value === 'analytics' || value === 'essential' ? value : 'unset'
  } catch {
    return 'unavailable'
  }
}

export function storePrivacyChoice(choice: PrivacyChoice) {
  try {
    window.localStorage.setItem(privacyChoiceKey, choice)
  } catch {
    // A browser can allow reads while blocking writes. Never enable tracking
    // when the person's choice could not be saved.
    writeFailed = true
    if (choice === 'essential') {
      try {
        window.localStorage.removeItem(privacyChoiceKey)
      } catch {
        /* Access blocked. */
      }
    }
  }
}
