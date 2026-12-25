'use client'

import { useState } from 'react'
import { annualFees, blankFees, feeFields } from '@/lib/accounting-offers'
import { EuroField } from './EuroField'
import { euros } from '@/lib/arrival-quotes'
import { QuoteLetter, save } from './QuoteLetter'

const example = () => [
  { monthly: '85', extras: '20', annual: '350', setup: '120' },
  { monthly: '135', extras: '0', annual: '0', setup: '0' },
]
export function AccountantTools({
  calculatorTitle,
  requestTitle,
  requestText,
}: {
  calculatorTitle: string
  requestTitle: string
  requestText: string
}) {
  const [rows, setRows] = useState(example)
  const [demo, setDemo] = useState(true)
  const [edited, setEdited] = useState(false)
  const [form, setForm] = useState('sole trader (toiminimi)')
  const [volume, setVolume] = useState('')
  const [payroll, setPayroll] = useState('')
  const [detail, setDetail] = useState('')
  const [a, b] = rows.map(annualFees)
  const difference = a && b ? a.first - b.first : null
  const message = [
    'Hello, please quote in English for bookkeeping for a Finnish ' + form + '.',
    'Typical month: ' + (volume.trim() || '[sales invoices, purchases, bank transactions and currencies]'),
    'Payroll: ' + (payroll.trim() || '[number of payslips per month or none]'),
    'Starting point: ' + (detail.trim() || '[start month, software, existing records and type of work]'),
    requestText,
    'Thank you.',
  ].join('\n\n')
  return (
    <>
      <section id="compare" className="arrival-sheet" aria-labelledby="annual-cost">
        <div className="arrival-sheet-top">
          <div>
            <p className="eyebrow">Annual fee comparison</p>
            <h2 id="annual-cost">{calculatorTitle}</h2>
          </div>
          <button
            className="arrival-reset"
            type="button"
            onClick={() => {
              if (
                edited &&
                !window.confirm(
                  demo
                    ? 'Clear the examples and your edits to start with blank quotes?'
                    : 'Replace your quotes with the examples?',
                )
              )
                return
              setEdited(false)
              setRows(demo ? [blankFees(), blankFees()] : example())
              setDemo(!demo)
            }}
          >
            {demo ? 'Use my own quotes' : 'Restore examples'}
          </button>
        </div>
        <p>
          {demo && <strong>Fictional example prices. </strong>}Use the same VAT basis and workload for both
          quotes. Enter zero for included items. Leave unknown amounts blank until you get a written answer.
        </p>
        <div className="fee-grid">
          <div className="fee-labels">
            <strong>Fee in euros</strong>
            <strong>Quote A</strong>
            <strong>Quote B</strong>
          </div>
          {feeFields.map(([key, title]) => (
            <div key={key} className="fee-line">
              <span>{title}</span>
              {rows.map((row, i) => (
                <EuroField
                  key={i}
                  label={'Quote ' + (i ? 'B' : 'A') + ' · ' + title + ' in euros'}
                  value={row[key]}
                  base={key === 'monthly'}
                  onChange={(value) => {
                    setEdited(true)
                    setRows(rows.map((r, j) => (i === j ? { ...r, [key]: value } : r)))
                  }}
                />
              ))}
            </div>
          ))}
          <div className="fee-line fee-total">
            <span>First 12 months</span>
            {[a, b].map((r, i) => (
              <strong key={i}>{r ? euros(r.first) : 'Incomplete'}</strong>
            ))}
          </div>
          <div className="fee-line">
            <span>Following year at the same rates</span>
            {[a, b].map((r, i) => (
              <strong key={i}>{r ? euros(r.recurring) : '—'}</strong>
            ))}
          </div>
        </div>
        <div className="arrival-verdict" role="status">
          <strong>
            {difference === null
              ? 'Enter both monthly fees and all other costs.'
              : difference === 0
                ? 'The first-year totals are equal.'
                : 'Quote ' +
                  (difference > 0 ? 'B' : 'A') +
                  ' costs ' +
                  euros(Math.abs(difference)) +
                  ' less in year one.'}
          </strong>
          <span>
            12 months of bookkeeping and extras, plus annual work. Setup is charged once. Check who handles
            any work outside the agreement.
          </span>
        </div>
        {a && b && (
          <button
            type="button"
            className="arrival-reset"
            onClick={() =>
              save(
                [
                  demo ? 'Example prices' : 'Fee comparison',
                  'All amounts in euros',
                  ...feeFields.map(([key, title]) => title + ' · A ' + rows[0][key] + ' · B ' + rows[1][key]),
                  'First year · A ' + euros(a.first) + ' · B ' + euros(b.first),
                  'Next year · A ' + euros(a.recurring) + ' · B ' + euros(b.recurring),
                ].join('\n'),
                'expats-fi-accounting-fees.txt',
              )
            }
          >
            Download comparison ↓
          </button>
        )}
      </section>
      <section className="arrival-request" id="request" aria-labelledby="request-title">
        <div>
          <p className="eyebrow">Your enquiry</p>
          <h2 id="request-title">{requestTitle}</h2>
          <p>
            Use rough volumes and keep client names, account details and documents out of the request. Your
            entries stay in this tab until you leave. You choose whom to contact.
          </p>
          <div className="arrival-fields">
            <label>
              Business type
              <select value={form} onChange={(e) => setForm(e.target.value)}>
                <option value="sole trader (toiminimi)">Sole trader · toiminimi</option>
                <option value="limited company (Oy)">Limited company · Oy</option>
              </select>
            </label>
            <label>
              Typical month
              <input
                value={volume}
                placeholder="8 sales invoices, 25 receipts, EUR and GBP"
                onChange={(e) => setVolume(e.target.value)}
              />
            </label>
            <label>
              Payroll
              <input
                value={payroll}
                placeholder="2 payslips a month or none"
                onChange={(e) => setPayroll(e.target.value)}
              />
            </label>
            <label>
              Starting point
              <textarea
                rows={3}
                value={detail}
                placeholder="Design studio, starting in April, using spreadsheets"
                onChange={(e) => setDetail(e.target.value)}
              />
            </label>
          </div>
        </div>
        <QuoteLetter kind="accounts" message={message} />
      </section>
    </>
  )
}
