'use client'

import { useState } from 'react'
import type { ComparisonKind } from '@/lib/guide-listings'

export function save(text: string, file: string, type = 'text/plain') {
  const href = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' }))
  const a = document.createElement('a')
  a.href = href
  a.download = file
  a.click()
  setTimeout(() => URL.revokeObjectURL(href), 1000)
}

export function QuoteLetter({ kind, message }: { kind: ComparisonKind; message: string }) {
  const [copy, setCopy] = useState('')
  const [copiedText, setCopiedText] = useState('')
  async function copyBrief() {
    setCopiedText(message)
    try {
      await navigator.clipboard.writeText(message)
      setCopy('Copied. Paste the request into your email.')
    } catch {
      setCopy('Select the text above to copy it, or download the request.')
    }
  }

  return (
    <div className="arrival-letter">
      <h3>{kind === 'relocation' ? 'Questions for HR' : 'Request for a written quote'}</h3>
      <p>{message}</p>
      <div>
        <button
          type="button"
          className="button"
          data-analytics-event="quote_request_copy_clicked"
          data-analytics-section={kind}
          onClick={copyBrief}
        >
          Copy request
        </button>
        <button
          type="button"
          className="arrival-reset"
          data-analytics-event="quote_request_download"
          data-analytics-section={kind}
          onClick={() => save(message, 'expats-fi-' + kind + '-request.txt')}
        >
          Download ↓
        </button>
        <button type="button" className="arrival-reset" onClick={() => window.print()}>
          Print
        </button>
      </div>
      <span role="status">{copiedText === message ? copy : ''}</span>
    </div>
  )
}
