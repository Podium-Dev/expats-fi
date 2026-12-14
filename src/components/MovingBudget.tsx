'use client'

import { useState } from 'react'
import { budgetFields, budgetInputs, movingBudget, parseBudgetValue } from '@/lib/moving-budget'
import './moving-budget.css'

const currency = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 })
const euros = (cents: number) => currency.format(cents / 100)

export function MovingBudget() {
  const [values, setValues] = useState(() => budgetInputs(true))
  const result = movingBudget(values)
  return (
    <section className="move-budget" id="calculator" aria-labelledby="budget-title">
      <p className="eyebrow">Before your first payday</p>
      <h2 id="budget-title">Moving to Finland calculator</h2>
      <p>These are example amounts in euros, not national averages. Enter costs for your whole household. Use 0 for anything already paid or covered. Round partial weeks up.</p>
      <div className="move-budget__buttons">
        <button type="button" onClick={() => setValues(budgetInputs(false))}>Start from zero</button>
        <button type="button" onClick={() => setValues(budgetInputs(true))}>Restore example</button>
      </div>
      <div className="move-budget__fields">
        {budgetFields.map(([key, label]) => {
          const count = key === 'payments' || key === 'weeks'
          const invalid = parseBudgetValue(key, values[key]) === null
          return (
            <label key={key}>
              {label}{!count && ' (€)'}
              <input inputMode={count ? 'numeric' : 'decimal'} autoComplete="off" value={values[key]}
                aria-invalid={invalid} onChange={(event) => setValues({ ...values, [key]: event.target.value })} />
              {invalid && <small>{count ? 'Enter a whole number from 0 to 999.' : 'Enter an amount like 900 or 9,50 without spaces.'}</small>}
            </label>
          )
        })}
      </div>
      <div role="status" aria-atomic="true" className="move-budget__result">
        {result ? <>
          <div>Estimated spending <strong>{euros(result.spending)}</strong></div>
          <div>Deposit tied up <strong>{euros(result.deposit)}</strong></div>
          <div>Money kept aside <strong>{euros(result.reserve)}</strong></div>
          <div>Cash to have ready <strong>{euros(result.total)}</strong></div>
        </> : 'Check the highlighted amounts to see your total.'}
      </div>
      <p>Your numbers stay on this page and reset on reload. This estimate doesn’t determine permit eligibility.</p>
    </section>
  )
}
