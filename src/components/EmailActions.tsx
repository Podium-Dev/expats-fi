'use client'

import { useState } from 'react'
import { save } from './QuoteLetter'

export function EmailActions({ id, finnish, pair }: { id: string; finnish: string; pair: string }) {
  const [notice, setNotice] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(finnish)
      setNotice('Finnish text copied. Replace the brackets before sending.')
    } catch {
      setNotice('Select the Finnish text to copy it, or save both versions.')
    }
  }
  return (
    <div className="mail-actions">
      <button type="button" className="button" onClick={copy}>
        Copy Finnish
      </button>
      <button type="button" className="text-link" onClick={() => save(pair, 'expats-fi-' + id + '.txt')}>
        Save both versions
      </button>
      <span role="status">{notice}</span>
    </div>
  )
}
