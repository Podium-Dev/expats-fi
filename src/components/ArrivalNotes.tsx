'use client'

import { useState } from 'react'
import {
  airportNotes,
  airportRoutes,
  landlordNote,
  internetOptions,
  type AirportRoute,
  type ChildBand,
  type InternetOption,
} from '@/lib/arrival-notes'
import { save } from './QuoteLetter'
import './arrival-notes.css'

function NoteActions({ text, name }: { text: string; name: string }) {
  const [result, setResult] = useState<{ value: string; message: string }>()
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setResult({ value: text, message: 'Copied to clipboard.' })
    } catch {
      setResult({ value: text, message: 'Select the text above to copy it, or save a text file.' })
    }
  }
  return (
    <div className="arrival-notes__actions">
      <button type="button" className="button" onClick={copy}>
        Copy text
      </button>
      <button type="button" className="button button--light" onClick={() => save(text, name + '.txt')}>
        Save text file
      </button>
      <span role="status">{result?.value === text ? result.message : ''}</span>
    </div>
  )
}

export function AirportNotes() {
  const [route, setRoute] = useState<AirportRoute>('helsinki')
  const [child, setChild] = useState<ChildBand>('none')
  const [late, setLate] = useState(false)
  const steps = airportNotes(route, child, late)
  const heading = 'Helsinki Airport to ' + airportRoutes[route]
  const url =
    route === 'onward'
      ? 'https://www.vr.fi/en/railway-stations-and-routes/get-to-the-airport-by-train'
      : 'https://reittiopas.hsl.fi/?locale=en'
  const text = [
    heading,
    ...steps.map((x, i) => i + 1 + '. ' + x),
    url,
    'Expats.fi · Travel notes only. You still need a valid ticket.',
  ].join('\n\n')
  return (
    <section className="arrival-notes" id="airport-plan" aria-labelledby="plan-heading">
      <p className="eyebrow">From arrivals</p>
      <h2 id="plan-heading">Save a plan for the airport</h2>
      <p>Choose your destination and save the steps before you fly. Check departure times on arrival.</p>
      <div className="arrival-notes__fields">
        <label>
          From Helsinki Airport to
          <select value={route} onChange={(e) => setRoute(e.target.value as AirportRoute)}>
            {Object.entries(airportRoutes).map(([v, label]) => (
              <option key={v} value={v}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Children travelling
          <select value={child} onChange={(e) => setChild(e.target.value as ChildBand)}>
            <option value="none">No children</option>
            <option value="small">Under 7</option>
            <option value="school">Ages 7 to 17</option>
            <option value="both">Both age groups</option>
          </select>
        </label>
      </div>
      <label className="arrival-notes__check">
        <input type="checkbox" checked={late} onChange={(e) => setLate(e.target.checked)} />I arrive late at
        night
      </label>
      <div className="arrival-notes__output" aria-live="polite">
        <h3>{airportRoutes[route]}</h3>
        <ol>
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <a href={url}>{route === 'onward' ? 'Check VR rail connections' : 'Open HSL Journey Planner'} ↗</a>
      </div>
      <NoteActions text={text} name="helsinki-airport-plan" />
    </section>
  )
}

export function BroadbandNotes() {
  const [plan, setPlan] = useState<InternetOption>('unsure')
  const [moving, setMoving] = useState(true)
  const [finnish, setFinnish] = useState(false)
  const note = landlordNote(plan, moving, finnish)
  return (
    <section className="arrival-notes" id="ask-landlord" aria-labelledby="internet-heading">
      <p className="eyebrow">Home broadband</p>
      <h2 id="internet-heading">Ask the landlord about internet</h2>
      <p>Choose the version that fits your flat. Add your address in your own email before sending.</p>
      <div className="arrival-notes__fields">
        <label>
          What do you know?
          <select value={plan} onChange={(e) => setPlan(e.target.value as InternetOption)}>
            {Object.entries(internetOptions).map(([v, label]) => (
              <option key={v} value={v}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Message language
          <select value={finnish ? 'fi' : 'en'} onChange={(e) => setFinnish(e.target.value === 'fi')}>
            <option value="en">English</option>
            <option value="fi">Finnish (suomi)</option>
          </select>
        </label>
      </div>
      <label className="arrival-notes__check">
        <input type="checkbox" checked={moving} onChange={(e) => setMoving(e.target.checked)} />I haven’t
        moved in yet
      </label>
      <div className="arrival-notes__output" aria-live="polite">
        <p lang={finnish ? 'fi' : 'en'}>{note}</p>
      </div>
      <NoteActions text={note} name={finnish ? 'nettiyhteys' : 'ask-about-internet'} />
    </section>
  )
}
