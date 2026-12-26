'use client'

import { useState } from 'react'
import { creditPrice, euroCents } from '@/lib/credit-compare'
import { exampleWages, wageEstimate } from '@/lib/tax-ceiling'
import './credit-comparison.css'
import './tax-ceiling.css'

const fields = [
  ['ceiling', 'Annual income ceiling (€)', 'Find tuloraja on your full-year wage tax card.'],
  ['received', 'Already paid this year (€)', 'Include gross pay and taxable benefits from all employers.'],
  ['remaining', 'Remaining regular pay (€)', 'Add all gross wages you still expect this calendar year.'],
  [
    'other',
    'Other pay still to come (€)',
    'Include bonuses, taxable benefits and side jobs once. Use 0 for none.',
  ],
] as const

export function TaxCeiling() {
  const [values, setValues] = useState(exampleWages)
  const estimate = wageEstimate(values)
  return (
    <section id="income-ceiling" className="credit-compare wage-check" aria-labelledby="income-title">
      <h2 id="income-title">Will I go over my tax card limit?</h2>
      <p>
        Use a full-year wage tax card covering January to December. For a revised card that covers only part
        of the year, check the dates and amounts in MyTax instead.
      </p>
      <p>
        Replace the example amounts with your own. The calculation runs in your browser. This tool neither
        saves your figures nor sends them to Vero.
      </p>
      <div className="credit-compare__offers">
        {fields.map(([name, label, help]) => (
          <div key={name}>
            <label htmlFor={'wage-amount-' + name}>{label}</label>
            <input
              id={'wage-amount-' + name}
              aria-describedby={'hint-' + name}
              inputMode="decimal"
              autoComplete="off"
              maxLength={16}
              value={values[name]}
              aria-invalid={euroCents(values[name]) === null}
              onChange={(e) => setValues({ ...values, [name]: e.target.value })}
            />
            <small id={'hint-' + name}>{help}</small>
          </div>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        {estimate ? (
          <>
            <p>
              Estimated gross income for the year <strong>{creditPrice(estimate.projected)}</strong>
            </p>
            <p>
              <strong>
                {estimate.difference === 0
                  ? 'Exactly at your ceiling'
                  : creditPrice(Math.abs(estimate.difference)) +
                    (estimate.difference > 0 ? ' above' : ' below') +
                    ' your ceiling'}
              </strong>
            </p>
          </>
        ) : (
          <p>
            Complete each amount using zero or a positive number with up to two decimals, such as 2 850,50.
          </p>
        )}
      </div>
      <p>
        This measures your income against the limit. Your tax rate, deductions and final tax depend on your
        circumstances. If the estimate has changed,{' '}
        <a href="https://www.vero.fi/en/individuals/tax-cards-and-tax-returns/tax_card/request-a-new-tax-card/">
          check your card with Vero
        </a>
        .
      </p>
      <div className="wage-check__actions">
        <button
          type="button"
          className="button button--small"
          onClick={() => setValues({ ceiling: '', received: '', remaining: '', other: '' })}
        >
          Clear amounts
        </button>
        <button type="button" className="button button--small" onClick={() => setValues(exampleWages)}>
          Restore example
        </button>
      </div>
    </section>
  )
}
