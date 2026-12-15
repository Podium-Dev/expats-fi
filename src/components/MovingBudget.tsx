'use client'

import { useState } from 'react'
import { compareRents } from '@/lib/city-rents'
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
  const [rooms, setRooms] = useState<1 | 2 | 3>(2)
  const result = monthlyBalance(values)
  const rentCents = parseBudgetValue('rent', values.rent)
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
      <section id="city-costs" className="city-costs" aria-labelledby="city-costs-title">
        <h2 id="city-costs-title">How far would your budget go in five Finnish cities?</h2>
        <p>Pick a flat size. We swap in each area’s median rent and keep your other costs above the same. Monthly spending excludes savings. Select a rent to use it in your budget.</p>
        <div className="move-budget__buttons" role="group" aria-label="Flat size">
          {([1, 2, 3] as const).map(size => (
            <button type="button" key={size} aria-pressed={rooms === size} onClick={() => setRooms(size)}>
              {size === 1 ? '1 room' : size === 2 ? '2 rooms' : '3+ rooms'}
            </button>
          ))}
        </div>
        <table>
          <caption>Monthly costs for {rooms === 3 ? '3+ rooms' : rooms === 2 ? '2 rooms' : '1 room'}</caption>
          <thead><tr><th scope="col">Area</th><th scope="col">Rent</th><th scope="col">Spending</th></tr></thead>
          <tbody>
            {compareRents(values, rooms).map(({ city, rent, result: comparison }) => (
              <tr key={city}>
                <th scope="row">{city}</th>
                <td><button type="button" aria-label={`Use €${rent} rent for ${city}`}
                  onClick={() => setValues({ ...values, rent })}>{euros(Number(rent) * 100)}</button></td>
                <td>{comparison ? euros(comparison.spending) : 'Check inputs'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p role="status">Rent in your budget: {rentCents === null ? 'Check your rent above' : euros(rentCents)}.</p>
        <p>Source: <a href="https://pxdata.stat.fi/PxWeb/pxweb/en/StatFin/StatFin__asvu/15fc.px/">Statistics Finland, table 15fc</a>, July to September 2026. Non-subsidised rentals, not asking prices. Espoo includes Kauniainen. Kitchens don’t count as rooms.</p>
      </section>
    </section>
  )
}
