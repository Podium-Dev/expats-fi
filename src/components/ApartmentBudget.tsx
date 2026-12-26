'use client'

import { useState } from 'react'
import { apartmentBudget, apartmentExample } from '@/lib/apartment-budget'
import { creditPrice, euroCents } from '@/lib/credit-compare'
import './credit-comparison.css'
import './tax-ceiling.css'

const amounts = [
  ['sale', 'Selling price', 'Myyntihinta. Exclude the company debt.'],
  ['share', 'Housing company loan share', 'Yhtiölainaosuus assigned to this apartment.'],
  ['loan', 'Mortgage paid to seller', 'Exclude any borrowing for other costs.'],
  ['fees', 'Other one-off costs', 'Include bank and registration fees. Leave out transfer tax.'],
  ['payment', 'Your monthly mortgage payment', 'Include repayment, interest and fees from your bank.'],
  ['maintenance', 'Monthly maintenance charge', 'Hoitovastike for this apartment.'],
  ['financing', 'Financing charge now', 'Current monthly rahoitusvastike.'],
  [
    'future',
    'Financing charge later',
    'Monthly amount after any interest-only period. Use the current charge if unchanged.',
  ],
  [
    'running',
    'Other monthly costs',
    'For example water, plot rent, parking and insurance. Include each cost once.',
  ],
] as const

export function ApartmentBudget() {
  const [values, set] = useState(apartmentExample)
  const result = apartmentBudget(values)
  return (
    <section id="housing-costs" className="credit-compare wage-check" aria-labelledby="apt-budget-title">
      <h2 id="apt-budget-title">What will this apartment cost?</h2>
      <p>
        Use this example for a standard purchase of all the shares for one apartment. It assumes you leave the
        housing company loan in place and the sale price plus that loan is the full taxable price.
      </p>
      <p>
        Replace the examples with the amounts from the advert, bank and property manager. The figures stay in
        your browser.
      </p>
      <div className="credit-compare__offers">
        {amounts.map(([field, name, hint]) => (
          <div key={field}>
            <label htmlFor={'apt-' + field}>{name} (€)</label>
            <input
              id={'apt-' + field}
              aria-describedby={'apt-hint-' + field}
              inputMode="decimal"
              autoComplete="off"
              maxLength={16}
              aria-invalid={euroCents(values[field]) === null}
              value={values[field]}
              onChange={(e) => set({ ...values, [field]: e.target.value })}
            />
            <small id={'apt-hint-' + field}>{hint}</small>
          </div>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        {'error' in result ? (
          <p>{result.error}</p>
        ) : (
          <dl className="vat-result">
            <div>
              <dt>Debt-free price</dt>
              <dd>{creditPrice(result.debtFree)}</dd>
            </div>
            <div>
              <dt>Transfer tax at 1.5%</dt>
              <dd>{creditPrice(result.tax)}</dd>
            </div>
            <div>
              <dt>Own cash including tax and fees</dt>
              <dd>{creditPrice(result.cash)}</dd>
            </div>
            <div>
              <dt>Per month now</dt>
              <dd>{creditPrice(result.now)}</dd>
            </div>
            <div>
              <dt>Per month later</dt>
              <dd>{creditPrice(result.later)}</dd>
            </div>
          </dl>
        )}
      </div>
      <p>
        Only the financing charge changes in the later estimate. Other payments can change too. Check{' '}
        <a href="https://www.vero.fi/en/individuals/property/transfer-tax/buyer-of-a-flat/">
          Vero’s housing share tax rules
        </a>{' '}
        and confirm your actual loan costs with the bank before making an offer.
      </p>
      <button className="button" type="button" onClick={() => set(apartmentExample)}>
        Restore example
      </button>
    </section>
  )
}
