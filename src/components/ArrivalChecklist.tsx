'use client'
import { useEffect, useState } from 'react'
import { trackAnalyticsEvent } from '@/lib/analytics'
const tasks = [
  [
    'route',
    'Before arrival',
    'Check your residence route and documents',
    '/resources/?category=Immigration%20%26%20permits#resource-library',
  ],
  [
    'work',
    'Before arrival',
    'Confirm your start date and payroll contact',
    '/resources/?category=Work%20%26%20money#resource-library',
  ],
  ['study', 'Before arrival', 'Confirm enrolment and student housing options', '/study/'],
  ['family', 'Before arrival', 'Find your local school and daycare contacts', '/family/'],
  ['lease', 'Before arrival', 'Check your rental terms and move-in date', '/housing/lease-deposit-and-moving-in/'],
  [
    'address',
    'First two weeks',
    'Check registration and address requirements',
    '/resources/guide-moving-to-finland-registration/',
  ],
  ['city', 'First two weeks', 'Find your city advice service', '/cities/'],
  ['tax', 'First two weeks', 'Check whether you need a tax card', '/resources/guide-living-in-finland-tax/'],
  ['bank', 'By day 90', 'Arrange banking and digital identification', '/start-here/digital-finland-survival-kit/'],
  [
    'health',
    'By day 90',
    'Check how to access healthcare',
    '/resources/guide-living-in-finland-public-healthcare/',
  ],
  [
    'kela',
    'By day 90',
    'Review Kela coverage for your situation',
    '/resources/guide-living-in-finland-social-security/',
  ],
  ['language', 'By day 90', 'Choose a Finnish practice group', '/learn-finnish/'],
] as const
const routes = ['work', 'study', 'family', 'other']
const storage = 'expats-arrival-v1'
export function ArrivalChecklist() {
  const [route, setRoute] = useState('other')
  const [done, setDone] = useState<string[]>([])
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const previous = JSON.parse(localStorage.getItem(storage) || 'null')
        if (previous && routes.includes(previous.route) && Array.isArray(previous.done)) {
          setRoute(previous.route)
          setDone(previous.done)
          if (previous.done.length) trackAnalyticsEvent('checklist_resumed')
        }
      } catch {
        setError(true)
      }
      setReady(true)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])
  function update(next: string, items: string[]) {
    setRoute(next)
    setDone(items)
    try {
      localStorage.setItem(storage, JSON.stringify({ route: next, done: items }))
      setError(false)
    } catch {
      setError(true)
    }
  }
  const visible = tasks.filter(([key]) => !routes.includes(key) || key === route)
  const remaining = visible.filter(([key]) => !done.includes(key))
  return (
    <section id="checklist" className="action-panel arrival-list">
      <p className="eyebrow">On this device</p>
      <h2>My first 90 days</h2>
      <p>Use this as a planning aid. Check official deadlines before choosing when to act.</p>
      <label>
        Moving for{' '}
        <select value={route} disabled={!ready} onChange={(e) => update(e.target.value, done)}>
          {routes.map((r) => (
            <option key={r} value={r}>
              {r === 'other' ? 'a general move' : r}
            </option>
          ))}
        </select>
      </label>
      <progress value={visible.length - remaining.length} max={visible.length} />
      <p role="status">
        {visible.length - remaining.length} of {visible.length} complete ·{' '}
        {remaining.length ? 'Next up — ' + remaining[0][2] : 'All tasks complete'}
      </p>
      {['Before arrival', 'First two weeks', 'By day 90'].map((stage) => (
        <fieldset key={stage}>
          <legend>{stage}</legend>
          {visible
            .filter((t) => t[1] === stage)
            .map(([key, , label, href]) => (
              <div key={key}>
                <label>
                  <input
                    disabled={!ready}
                    type="checkbox"
                    checked={done.includes(key)}
                    onChange={(e) => {
                      if (e.target.checked && !done.length) trackAnalyticsEvent('checklist_started')
                      if (e.target.checked && remaining.length === 1) trackAnalyticsEvent('checklist_completed')
                      update(route, e.target.checked ? [...done, key] : done.filter((t) => t !== key))
                    }}
                  />
                  {label}
                </label>
                <a href={href} aria-label={'Guide for ' + label}>
                  Guide →
                </a>
              </div>
            ))}
        </fieldset>
      ))}
      <p>
        {error
          ? 'Storage unavailable. Progress will only last for this visit.'
          : 'Changes stay in this browser. You can clear them at any time.'}
      </p>
      <button onClick={() => window.print()}>Print checklist</button>{' '}
      <button
        onClick={() => {
          if (window.confirm('Clear saved checklist progress?')) {
            update('other', [])
            try {
              localStorage.removeItem(storage)
            } catch {
              setError(true)
            }
          }
        }}
      >
        Clear progress
      </button>
    </section>
  )
}
