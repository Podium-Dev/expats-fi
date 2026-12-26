'use client'

import { useState } from 'react'
import { creditPrice, euroCents } from '@/lib/credit-compare'
import { commuteCost, commuteDays, exampleHomes, duration, wholeNumber } from '@/lib/commute'
import './credit-comparison.css'

const fields = [
  ['rent', 'Monthly rent (€)'],
  ['extras', 'Other housing costs per month (€)'],
  ['minutes', 'Round trip each day (minutes)'],
  ['fare', 'Return travel per day (€)'],
  ['pass', '30-day ticket (€), optional'],
] as const

export function CommuteCost() {
  const [days, setDays] = useState(commuteDays)
  const [homes, setHomes] = useState(exampleHomes)
  const results = homes.map((home) => commuteCost(home, days))
  const [a, b] = results
  const daysInvalid = wholeNumber(days, 30) === null
  return (
    <section className="credit-compare" id="commute" aria-labelledby="commute-title">
      <h2 id="commute-title">Which home leaves you more time and money?</h2>
      <p>
        Compare one person’s travel over 30 days. Replace the sample figures with your own. Use the full cost
        and time for both directions together. Your numbers stay in this tab.
      </p>
      <label>
        Days commuting out of 30
        <input
          inputMode="numeric"
          autoComplete="off"
          maxLength={3}
          value={days}
          aria-invalid={daysInvalid}
          aria-describedby={daysInvalid ? 'commute-days-error' : undefined}
          onChange={(event) => setDays(event.target.value)}
        />
      </label>
      {daysInvalid && <p id="commute-days-error">Enter a whole number from 0 to 30.</p>}
      <p>
        Use 0 for costs you do not have. Leave the ticket box empty if there is no 30-day option. For each
        home the lower travel price is used.
      </p>
      <div className="credit-compare__offers">
        {homes.map((home, i) => {
          const result = results[i]
          return (
            <fieldset key={i}>
              <legend>Home {i ? 'B' : 'A'}</legend>
              {fields.map(([key, label]) => {
                const time = key === 'minutes'
                const invalid = time
                  ? wholeNumber(home.minutes, 1440) === null
                  : (key !== 'pass' || !!home.pass.trim()) && euroCents(home[key]) === null
                const id = 'commute-' + i + '-' + key
                return (
                  <div key={key}>
                    <label htmlFor={id}>
                      {label}
                      <input
                        id={id}
                        autoComplete="off"
                        inputMode={time ? 'numeric' : 'decimal'}
                        value={home[key]}
                        maxLength={16}
                        aria-invalid={invalid}
                        aria-describedby={invalid ? id + '-error' : undefined}
                        onChange={(event) => {
                          const value = event.target.value
                          setHomes((rows) =>
                            rows.map((row, index) => (index === i ? { ...row, [key]: value } : row)),
                          )
                        }}
                      />
                    </label>
                    {invalid && (
                      <p id={id + '-error'}>
                        {time
                          ? 'Enter whole minutes from 0 to 1440.'
                          : 'Enter a non-negative euro amount, for example 45,50.'}
                      </p>
                    )}
                  </div>
                )
              })}
              {result && (
                <dl>
                  <dt>{result.option}</dt>
                  <dd>{creditPrice(result.travel)}</dd>
                  <dt>Home and travel</dt>
                  <dd>{creditPrice(result.total)}</dd>
                  <dt>Time commuting</dt>
                  <dd>{duration(result.minutes)}</dd>
                </dl>
              )}
            </fieldset>
          )
        })}
      </div>
      <p role="status" aria-atomic="true">
        {a && b ? (
          <>
            {a.total === b.total
              ? 'Both cost the same.'
              : 'Home ' +
                (a.total < b.total ? 'A' : 'B') +
                ' costs ' +
                creditPrice(Math.abs(a.total - b.total)) +
                ' less.'}{' '}
            {a.minutes === b.minutes
              ? 'Travel time is equal.'
              : 'Home ' +
                (a.minutes < b.minutes ? 'A' : 'B') +
                ' saves ' +
                duration(Math.abs(a.minutes - b.minutes)) +
                ' of travel.'}
          </>
        ) : (
          'Check the highlighted fields to compare both homes.'
        )}
      </p>
      <p>
        The estimate uses one month of housing costs. Include water, utilities and parking once. It leaves out
        deposits and moving costs. If you already have a pass, use only the extra travel cost for each
        location.
      </p>
      <button
        className="button"
        type="button"
        onClick={() => {
          setDays(commuteDays)
          setHomes(exampleHomes)
        }}
      >
        Restore example
      </button>
    </section>
  )
}
