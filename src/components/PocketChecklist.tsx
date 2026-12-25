'use client'

import { useState } from 'react'
import { checklistText, type ChecklistItem } from '@/lib/article-checklists'
import { save } from './QuoteLetter'
import './pocket-checklist.css'

export function PocketChecklist({
  items,
  title,
  slug,
  path = `/resources/${slug}/`,
}: {
  items: ChecklistItem[]
  title: string
  slug: string
  path?: string
}) {
  const [done, setDone] = useState<number[]>([])
  const [notice, setNotice] = useState('')
  function text() {
    return checklistText(title, items, done, window.location.origin + path)
  }
  return (
    <fieldset id="checklist" className="pocket-list">
      <legend>{title}</legend>
      <div className="pocket-progress">
        <span aria-live="polite">
          {done.length} of {items.length} checked
        </span>
        <progress value={done.length} max={items.length} aria-label="Checklist progress" />
      </div>
      {items.map(({ heading, body }, i) => (
        <label key={i}>
          <input
            type="checkbox"
            checked={done.includes(i)}
            onChange={(event) => {
              setNotice('')
              setDone(event.target.checked ? [...done, i] : done.filter((n) => n !== i))
            }}
          />
          <span>
            <strong>{heading}</strong> {body}
          </span>
        </label>
      ))}
      <div className="pocket-actions">
        <button
          type="button"
          className="button"
          onClick={() => save(text(), 'expats-fi-' + slug + '-checklist.txt')}
        >
          Download checklist
        </button>
        <button
          type="button"
          className="text-link"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text())
              setNotice('Copied to your clipboard.')
            } catch {
              setNotice('Clipboard unavailable. Download the text file instead.')
            }
          }}
        >
          Copy list
        </button>
        <button
          type="button"
          className="text-link"
          onClick={() => {
            document.body.classList.add('printing-checklist')
            try {
              window.print()
            } finally {
              document.body.classList.remove('printing-checklist')
            }
          }}
        >
          Print list
        </button>
        {done.length > 0 && (
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setDone([])
              setNotice('Checklist cleared.')
            }}
          >
            Clear ticks
          </button>
        )}
      </div>
      <small role="status">
        {notice || 'Ticks last until you leave this page. Download a copy to take with you.'}
      </small>
    </fieldset>
  )
}
