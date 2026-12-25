'use client'

import { useState } from 'react'
import { planRooms, roomPrice, roomEnquiry, nightCount, type Phase } from '@/lib/team-stay'
import { save } from './QuoteLetter'
import './team-stay.css'

const empty = { people: '', nights: '' }
const blank = { rate: '', fees: '' }
const euro = new Intl.NumberFormat('en-FI', { style: 'currency', currency: 'EUR' })
const money = (value: number) => euro.format(value / 100)
export function TeamStay() {
  const [phases, setPhases] = useState<Phase[]>([empty])
  const [capacity, setCapacity] = useState('1')
  const [quotes, setQuotes] = useState([blank, blank])
  const plan = planRooms(phases, capacity)
  const flexible = plan && roomPrice(plan.unitNights, quotes[0])
  const fixed = plan && roomPrice(plan.held, quotes[1])

  function reset(example: boolean) {
    setPhases(
      example
        ? [
            { people: '6', nights: '14' },
            { people: '4', nights: '7' },
          ]
        : [empty],
    )
    setCapacity(example ? '2' : '1')
    if (!example) setQuotes([blank, blank])
  }

  return (
    <section className="team-stay" id="room-plan" aria-labelledby="team-stay-title">
      <h2 id="team-stay-title">How many apartments will you need?</h2>
      <p>
        Start a new phase each time the number of people changes. Use consecutive nights and the same
        apartment size throughout.
      </p>
      <div className="team-actions">
        <button className="text-link" type="button" onClick={() => reset(true)}>
          Load the six-person example
        </button>
        <button className="text-link" type="button" onClick={() => reset(false)}>
          Clear plan
        </button>
      </div>
      <label>
        People per apartment
        <input inputMode="numeric" value={capacity} onChange={(e) => setCapacity(e.target.value)} />
      </label>
      {phases.map((phase, i) => (
        <fieldset key={i}>
          <legend>Phase {i + 1}</legend>
          <div className="team-pair">
            {(['people', 'nights'] as const).map((field) => (
              <label key={field}>
                {field === 'people' ? 'People' : 'Nights'}
                <input
                  inputMode="numeric"
                  value={phase[field]}
                  onChange={(e) =>
                    setPhases(
                      phases.map((item, k) => (k === i ? { ...item, [field]: e.target.value } : item)),
                    )
                  }
                />
              </label>
            ))}
          </div>
          {phases.length > 1 && (
            <button
              type="button"
              className="text-link"
              onClick={() => setPhases(phases.filter((_, k) => k !== i))}
            >
              Remove phase {i + 1}
            </button>
          )}
        </fieldset>
      ))}
      {phases.length < 12 && (
        <button type="button" className="text-link" onClick={() => setPhases([...phases, empty])}>
          + Add phase
        </button>
      )}
      <div className="team-result" aria-live="polite">
        {plan ? (
          <>
            <strong>{nightCount(plan.unitNights)}</strong>
            <p>
              {plan.schedule
                .map(({ units }, i) => `Phase ${i + 1} needs ${units} apartment${units === 1 ? '' : 's'}.`)
                .join(' ')}
            </p>
            <p>
              The changing schedule leaves {nightCount(plan.unused, 'unused bed')}. Keeping the peak capacity
              for the full stay adds {nightCount(plan.held - plan.unitNights)}.
            </p>
          </>
        ) : (
          <p>Enter whole numbers from 1 to 999 in all the fields above.</p>
        )}
      </div>
      <details>
        <summary>Compare two prices in euros</summary>
        <p>
          Use a flat rate per apartment per night. Include taxes and the total non-refundable extras for each
          option. Blank extras count as zero.
        </p>
        {['Change with the crew', 'Keep all apartments'].map((name, i) => (
          <fieldset key={name}>
            <legend>{name}</legend>
            <div className="team-pair">
              {(['rate', 'fees'] as const).map((field) => (
                <label key={field}>
                  {field === 'rate' ? 'Nightly rate (€)' : 'Total extras (€)'}
                  <input
                    inputMode="decimal"
                    value={quotes[i][field]}
                    onChange={(e) =>
                      setQuotes(quotes.map((q, k) => (k === i ? { ...q, [field]: e.target.value } : q)))
                    }
                  />
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="team-result" aria-live="polite">
          {fixed !== null && flexible !== null ? (
            <>
              <p>
                Changing schedule <strong>{money(flexible)}</strong>
              </p>
              <p>
                Full stay <strong>{money(fixed)}</strong>
              </p>
              <p>
                {fixed === flexible
                  ? 'Both cost the same.'
                  : (fixed > flexible ? 'Changing the number of apartments' : 'Keeping all apartments') +
                    ' costs ' +
                    money(Math.abs(fixed - flexible)) +
                    ' less.'}
              </p>
            </>
          ) : (
            <p>
              Complete the schedule and enter both positive nightly rates. Use up to two decimals and zero or
              more for extras.
            </p>
          )}
        </div>
      </details>
      <button
        type="button"
        className="button"
        disabled={!plan}
        onClick={() => plan && save(roomEnquiry(plan), 'expats-fi-team-enquiry.txt')}
      >
        Download quote request
      </button>
      <p>
        The request includes your headcounts and nights. Add the site and start date yourself. Your prices
        stay private. Nothing is sent.
      </p>
    </section>
  )
}
