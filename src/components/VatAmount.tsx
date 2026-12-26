'use client'

import { useState } from 'react'
import { creditPrice, euroCents } from '@/lib/credit-compare'
import { rateInHundredths, vatAmount, type VatBasis } from '@/lib/vat-amount'
import './credit-comparison.css'
import './tax-ceiling.css'

export function VatAmount({ receipt }: { receipt: boolean }) {
  const [basis, setBasis] = useState<VatBasis>(receipt ? 'gross' : 'net')
  const [amount, setAmount] = useState(receipt ? '125.50' : '100')
  const [rate, setRate] = useState('25.5')
  const estimate = vatAmount(amount, rate, basis)
  return (
    <section id="vat" className="credit-compare wage-check" aria-labelledby="vat-title">
      <h2 id="vat-title">Finnish VAT calculator</h2>
      <p>
        Start with a price before VAT or a total that includes it. Enter one rate at a time. If a receipt
        lists two rates, calculate each subtotal separately.
      </p>
      <p>
        These are example figures. Check{' '}
        <a href="https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/vat/rates-of-vat">
          Vero’s current VAT rates
        </a>{' '}
        for your purchase or sale. Figures stay on this device.
      </p>
      <div className="credit-compare__offers">
        <div>
          <label htmlFor="vat-mode">Price on the document</label>
          <select
            id="vat-mode"
            value={basis}
            onChange={(e) => setBasis(e.target.value === 'gross' ? 'gross' : 'net')}
          >
            <option value="gross">Includes VAT</option>
            <option value="net">Excludes VAT</option>
          </select>
          <small>
            {basis === 'gross'
              ? 'Look for “sis. alv” on the receipt.'
              : 'For a quote showing a price plus VAT.'}
          </small>
        </div>
        <div>
          <label htmlFor="vat-amount">
            {basis === 'gross' ? 'Price including VAT' : 'Price before VAT'} (€)
          </label>
          <input
            id="vat-amount"
            autoComplete="off"
            maxLength={16}
            inputMode="decimal"
            aria-invalid={euroCents(amount) === null}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="vat-rate">VAT rate (%)</label>
          <input
            id="vat-rate"
            autoComplete="off"
            inputMode="decimal"
            maxLength={6}
            aria-invalid={rateInHundredths(rate) === null}
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            aria-describedby="vat-help"
          />
          <small id="vat-help">Use a comma or a point, for example 25,5.</small>
        </div>
      </div>
      <div role="status" aria-atomic="true">
        {estimate ? (
          <dl className="vat-result">
            <div>
              <dt>Before VAT</dt>
              <dd>{creditPrice(estimate.net)}</dd>
            </div>
            <div>
              <dt>VAT (ALV)</dt>
              <dd>{creditPrice(estimate.vat)}</dd>
            </div>
            <div>
              <dt>Including VAT</dt>
              <dd>{creditPrice(estimate.gross)}</dd>
            </div>
          </dl>
        ) : (
          <p>
            {euroCents(amount) === null
              ? 'Enter a non-negative euro amount with up to two decimals.'
              : 'Enter a percentage from 0 to 100 with up to two decimals.'}
          </p>
        )}
      </div>
      <p>
        Rounded to the nearest cent for this amount. A till may round each line separately. Use the{' '}
        <a href="https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/vat/how-to-calculate-vat/">
          Tax Administration’s formulas
        </a>{' '}
        to check the arithmetic. This tool cannot determine registration, exemptions or deductions.
      </p>
      <div className="wage-check__actions">
        <button
          type="button"
          className="button"
          onClick={() => {
            setBasis(receipt ? 'gross' : 'net')
            setAmount(receipt ? '125.50' : '100')
            setRate('25.5')
          }}
        >
          Restore example
        </button>
      </div>
    </section>
  )
}
