'use client'

import { useState } from 'react'
import { budgetFields, budgetInputs, monthlyBalance, monthlyFields, monthlyInputs, movingBudget, parseBudgetValue } from '@/lib/moving-budget'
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
      <BudgetFields fields={budgetFields} values={values} setValues={setValues} defaults={budgetInputs} />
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

function BudgetFields<K extends typeof budgetFields[number][0] | typeof monthlyFields[number][0]>({
  fields, values, setValues, defaults,
}: {
  fields: ReadonlyArray<readonly [K, string, string]>
  values: Record<K, string>
  setValues: (values: Record<K, string>) => void
  defaults: (example: boolean) => Record<K, string>
}) {
  return (
    <>
      <div className="move-budget__buttons">
        <button type="button" onClick={() => setValues(defaults(false))}>Start from zero</button>
        <button type="button" onClick={() => setValues(defaults(true))}>Restore example</button>
      </div>
      <div className="move-budget__fields">
        {fields.map(([key, label]) => {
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
    </>
  )
}

export function MonthlyBudget() {
  const [values, setValues] = useState(() => monthlyInputs(true))
  const result = monthlyBalance(values)
  return (
    <section className="move-budget" id="calculator" aria-labelledby="monthly-title">
      <p className="eyebrow">After payday</p>
      <h2 id="monthly-title">Monthly cost of living calculator</h2>
      <p>Use what lands in your bank account after tax and contributions. Enter monthly amounts for everyone in your household. The example uses a €40,000 annual salary under Vero’s 2027 assumptions explained below. The costs are illustrative.</p>
      <BudgetFields fields={monthlyFields} values={values} setValues={setValues} defaults={monthlyInputs} />
      <div role="status" aria-atomic="true" className="move-budget__result">
        {result ? <>
          <div>Monthly spending <strong>{euros(result.spending)}</strong></div>
          <div>Savings goal <strong>{euros(result.savings)}</strong></div>
          <div data-shortfall={result.balance < 0}>
            {result.balance < 0 ? 'Short of your plan' : 'Left after savings'}
            <strong>{euros(Math.abs(result.balance))}</strong>
          </div>
        </> : 'Check the highlighted amounts to see your balance.'}
      </div>
      <p>This doesn’t calculate tax. Your entries stay on this page and reset on reload.</p>
    </section>
  )
}
