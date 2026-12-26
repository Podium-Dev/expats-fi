'use client'

import { useState } from 'react'
import { creditPrice, euroCents, repayment, sampleOffers, type Instalments } from '@/lib/credit-compare'
import './credit-comparison.css'

const fields = [
  ['months', 'Number of months'],
  ['payment', 'Monthly payment (€)'],
  ['fees', 'All other fees combined (€)'],
] as const

export function CreditComparison() {
  const [amount, setAmount] = useState('1000')
  const [offers, setOffers] = useState<Instalments[]>(sampleOffers)
  const cents = euroCents(amount)
  const results = offers.map((plan) =>
    cents ? repayment(cents, plan) : { error: 'Check the amount borrowed.' },
  )
  const [a, b] = results
  const difference =
    'total' in a && 'total' in b && a.total !== undefined && b.total !== undefined
      ? a.total - b.total
      : undefined
  function change(index: number, key: keyof Instalments, value: string) {
    setOffers(offers.map((offer, i) => (i === index ? { ...offer, [key]: value } : offer)))
  }
  return (
    <section className="credit-compare" id="repayments" aria-labelledby="repayment-heading">
      <h2 id="repayment-heading">Compare total repayments</h2>
      <p>
        Use two offers for the same amount, with equal monthly payments within each offer. The starting
        figures are examples. Include recurring charges in each monthly payment. Add any remaining fees once.
      </p>
      <label>
        Amount borrowed (€)
        <input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>
      {!cents && <p role="alert">Use a positive amount, for example 1 250,50 or 1250.50.</p>}
      <div className="credit-compare__offers">
        {offers.map((plan, i) => {
          const result = results[i]
          return (
            <fieldset key={i}>
              <legend>Offer {i ? 'B' : 'A'}</legend>
              {fields.map(([key, label]) => (
                <label key={key}>
                  {label}
                  <input
                    inputMode={key === 'months' ? 'numeric' : 'decimal'}
                    value={plan[key]}
                    onChange={(e) => change(i, key, e.target.value)}
                  />
                </label>
              ))}
              {'error' in result ? (
                <p>{result.error}</p>
              ) : (
                <dl>
                  <dt>Total repaid</dt>
                  <dd>{creditPrice(result.total)}</dd>
                  <dt>Cost of credit</dt>
                  <dd>{creditPrice(result.cost)}</dd>
                </dl>
              )}
            </fieldset>
          )
        })}
      </div>
      <p role="status">
        {difference === undefined
          ? 'Check the figures to compare totals.'
          : difference === 0
            ? 'The total repaid is the same for both offers.'
            : `You would repay ${creditPrice(Math.abs(difference))} more with offer ${difference > 0 ? 'A' : 'B'}.`}
      </p>
      <p>
        Each total is the monthly payment times the number of months, plus other fees. This cannot calculate
        APR or handle changing payments, revolving credit or a larger final instalment. Check both written
        schedules before relying on the totals.
      </p>
      <button
        className="button"
        type="button"
        onClick={() => {
          setAmount('1000')
          setOffers(sampleOffers)
        }}
      >
        Restore example
      </button>
    </section>
  )
}
