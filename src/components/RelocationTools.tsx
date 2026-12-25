'use client'

import { useState } from 'react'
import { budgetFields, relocationBalance } from '@/lib/relocation-budget'
import { EuroField } from './EuroField'
import { euros } from '@/lib/arrival-quotes'
import { QuoteLetter, save } from './QuoteLetter'

const examples = [
  { eligible: '1800', cap: '1400', other: '300', held: '500' },
  { eligible: '1200', cap: '1400', other: '600', held: '900' },
]
const empty = { eligible: '', cap: '', other: '', held: '' }
const outcomes = [
  ['advance', 'Cash needed up front'],
  ['refund', 'Expected reimbursement'],
  ['held', 'Deposit held separately'],
  ['cost', 'Your eventual cost'],
] as const

export function RelocationTools({
  calculatorTitle,
  requestTitle,
  requestText,
}: {
  calculatorTitle: string
  requestTitle: string
  requestText: string
}) {
  const [rows, setRows] = useState(examples)
  const [demo, setDemo] = useState(true)
  const [edited, setEdited] = useState(false)
  const [plan, setPlan] = useState('')
  const [tasks, setTasks] = useState('')
  const results = rows.map(relocationBalance)
  const [a, b] = results
  const message = [
    'Hello, I’m planning my relocation to Finland and would like to confirm the package before booking.',
    'Destination and timing: ' + (plan.trim() || '[city and expected month]'),
    'I need help with: ' +
      (tasks.trim() || '[travel, shipment, accommodation, registrations and family support]'),
    requestText,
    'Thank you.',
  ].join('\n\n')
  return (
    <>
      <section id="compare" className="arrival-sheet" aria-labelledby="relocation-cost">
        <div className="arrival-sheet-top">
          <div>
            <p className="eyebrow">Employer reimbursement</p>
            <h2 id="relocation-cost">{calculatorTitle}</h2>
          </div>
          <button
            type="button"
            className="arrival-reset"
            onClick={() => {
              if (edited && !window.confirm('Replace your current figures?')) return
              setRows(demo ? [empty, empty] : examples)
              setEdited(false)
              setDemo(!demo)
            }}
          >
            {demo ? 'Use my own costs' : 'Restore examples'}
          </button>
        </div>
        <p>
          {demo && <strong>Fictional example packages. </strong>}Compare two plans for the same move. Include
          only amounts you pay yourself. Leave out bills paid directly by your employer. For each plan, use
          the reimbursement limit left after any deductions confirmed by HR.
        </p>
        <p>
          Enter zero for anything that does not apply. Leave unconfirmed figures blank. Use this for
          reimbursement against receipts. A cash allowance or separate limits for different expenses need a
          different calculation.
        </p>
        <div className="fee-grid">
          <div className="fee-labels">
            <strong>Amounts in euros</strong>
            <strong>Plan A</strong>
            <strong>Plan B</strong>
          </div>
          {budgetFields.map(([key, title]) => (
            <div className="fee-line" key={key}>
              <span>{title}</span>
              {rows.map((row, i) => (
                <EuroField
                  key={i}
                  label={'Plan ' + (i ? 'B' : 'A') + ' · ' + title + ' in euros'}
                  value={row[key]}
                  onChange={(value) => {
                    setRows(rows.map((r, j) => (i === j ? { ...r, [key]: value } : r)))
                    setEdited(true)
                  }}
                />
              ))}
            </div>
          ))}
          {outcomes.map(([key, title]) => (
            <div className={'fee-line' + (key === 'cost' ? ' fee-total' : '')} key={key}>
              <span>{title}</span>
              {results.map((r, i) => (
                <strong key={i}>{r ? euros(r[key]) : '—'}</strong>
              ))}
            </div>
          ))}
        </div>
        <div className="arrival-verdict" role="status">
          <strong>
            {!a || !b
              ? 'Complete both plans to compare costs.'
              : a.cost === b.cost
                ? 'The eventual costs are equal.'
                : 'Plan ' +
                  (a.cost < b.cost ? 'A' : 'B') +
                  ' costs ' +
                  euros(Math.abs(a.cost - b.cost)) +
                  ' less after reimbursement.'}
          </strong>
          <span>
            Assumes you pay everything before reimbursement, all eligible receipts are accepted up to the
            limit and the full deposit is returned. Check the repayment date with HR. This estimate excludes
            tax effects.
          </span>
        </div>
        {a && b && (
          <button
            type="button"
            className="arrival-reset"
            onClick={() =>
              save(
                [
                  demo ? 'Illustrative relocation packages' : 'Relocation comparison',
                  ...budgetFields.map(
                    ([key, title]) => title + ' · A ' + rows[0][key] + ' · B ' + rows[1][key] + ' (EUR)',
                  ),
                  ...outcomes.map(
                    ([key, title]) => title + ' · A ' + euros(a[key]) + ' · B ' + euros(b[key]),
                  ),
                  'Assumes reimbursement up to the limit and full deposit return. Excludes tax effects.',
                ].join('\n'),
                'expats-fi-relocation-costs.txt',
              )
            }
          >
            Download comparison ↓
          </button>
        )}
      </section>
      <section className="arrival-request" id="request" aria-labelledby="request-title">
        <div>
          <p className="eyebrow">Before committing to the move</p>
          <h2 id="request-title">{requestTitle}</h2>
          <p>
            Keep this general. Leave out names, addresses and identity details. Nothing is sent by this form.
          </p>
          <div className="arrival-fields">
            <label>
              City and expected month
              <input value={plan} onChange={(e) => setPlan(e.target.value)} placeholder="Tampere in May" />
            </label>
            <label>
              What do you need help with?
              <textarea
                rows={4}
                value={tasks}
                onChange={(e) => setTasks(e.target.value)}
                placeholder="One shipment, a furnished stay and school enquiries"
              />
            </label>
          </div>
        </div>
        <QuoteLetter kind="relocation" message={message} />
      </section>
    </>
  )
}
