'use client'

import { EuroField } from './EuroField'
import { QuoteLetter, save } from './QuoteLetter'
import { useState } from 'react'
import {
  calculateOffer,
  departure,
  euros,
  sampleOffers,
  type GuideKind,
  type Offer,
} from '@/lib/arrival-quotes'

type Amount = 'rate' | 'extras' | 'final' | 'deposit' | 'advance'
const option = (i: number) => 'Option ' + String.fromCharCode(65 + i)

export function ArrivalTools({
  kind,
  calculatorTitle,
  requestTitle,
  requestText,
}: {
  kind: GuideKind
  calculatorTitle: string
  requestTitle: string
  requestText: string
}) {
  const stay = kind === 'stay'
  const [offers, setOffers] = useState(() => sampleOffers(kind))
  const [active, setActive] = useState(0)
  const [example, setExample] = useState(true)
  const [edited, setEdited] = useState(false)
  const [nights, setNights] = useState('30')
  const [date, setDate] = useState('')
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState(stay ? 'Helsinki' : '')
  const [party, setParty] = useState('')
  const [notes, setNotes] = useState('')
  const [inventory, setInventory] = useState([{ item: '', count: '1' }])
  const days = Number(nights)
  const end = departure(date, days)
  const validDays = !stay || (Number.isInteger(days) && days > 0 && days <= 365)
  const totals = offers.map((o) => calculateOffer(o, kind, days))
  const complete = totals
    .flatMap((v, i) => (v ? [{ ...v, name: offers[i].label.trim() || option(i) }] : []))
    .sort((a, b) => a.cost - b.cost)
  const [first, second] = complete
  const totalLabels: [Amount, string][] = stay
    ? [
        ['rate', 'Accommodation'],
        ['extras', 'Utilities & other fees'],
        ['final', 'Cleaning'],
        ['deposit', 'Refundable deposit'],
        ['advance', 'Stay cost due now¹'],
      ]
    : [
        ['rate', 'Transport'],
        ['extras', 'Packing & cover'],
        ['final', 'Access, storage & other fees'],
      ]
  function change(i: number, field: keyof Offer, value: string | boolean) {
    setEdited(true)
    setOffers((rows) => rows.map((o, j) => (j === i ? { ...o, [field]: value } : o)))
  }
  function reset(sample: boolean) {
    setActive(0)
    setEdited(false)
    setExample(sample)
    setOffers(
      sampleOffers(kind).map((o, i) =>
        sample
          ? o
          : { label: option(i), rate: '', extras: '', final: '', deposit: '', advance: '', perNight: false },
      ),
    )
    if (sample) setNights('30')
  }
  const details = inventory
    .filter((x) => x.item.trim())
    .map((x) => '- ' + (x.count || '?') + ' × ' + x.item.trim())
    .join('\n')
  const brief = stay
    ? [
        'Hello, could you send me a written quote for a fully furnished apartment in ' +
          (destination.trim() || '[city or district]') +
          '?',
        'Arrival: ' +
          (date || '[date]') +
          ' · ' +
          (validDays ? nights : '[number of]') +
          ' nights' +
          (end ? ' · Departure: ' + end : ''),
        'Guests: ' + (party.trim() || '[adults and children]'),
        'Requirements: ' + (notes.trim() || '[beds, accessibility, pets, parking, commute]'),
      ]
    : [
        'Hello, please quote for a door-to-door move from ' +
          (origin.trim() || '[city and country]') +
          ' to ' +
          (destination.trim() || '[destination city and country]') +
          '.',
        'Collection: ' + (date || '[date or window]'),
        'Delivery window and access at both ends: ' +
          (notes.trim() || '[dates, floors, lift size, stairs and parking]'),
        'Inventory:\n' + (details || '- [quantity, items and dimensions]'),
      ]
  const message = [...brief, requestText, 'Thank you.'].join('\n\n')
  return (
    <>
      <section id="compare" className="arrival-sheet" aria-labelledby="quote-title">
        <div className="arrival-sheet-top">
          <div>
            <p className="eyebrow">{stay ? 'Stay calculator' : 'Moving costs'}</p>
            <h2 id="quote-title">{calculatorTitle}</h2>
          </div>
          <button
            type="button"
            className="arrival-reset"
            onClick={() => {
              if (
                !edited ||
                window.confirm(
                  example
                    ? 'Clear the example figures and your edits to start with blank quotes?'
                    : 'Replace your quotes with the example figures?',
                )
              )
                reset(!example)
            }}
          >
            {example ? 'Use my own quotes' : 'Restore examples'}
          </button>
        </div>
        <p>
          {example ? (
            <strong>
              Illustrative figures only. These are fictional offers, unrelated to the companies above.{' '}
            </strong>
          ) : (
            <strong>Enter your own quotes. </strong>
          )}
          Use euros including taxes. Enter 0 for included or free items. Leave unknown amounts blank.{' '}
          {stay
            ? 'Use the same dates and guests for all three offers.'
            : 'Use the same inventory, dates and delivery address for every quote.'}
        </p>
        {stay && (
          <div className="arrival-dates">
            <label>
              Check-in date
              <input
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value)
                }}
              />
            </label>
            <label>
              Nights
              <input
                type="number"
                aria-invalid={!validDays}
                min="1"
                max="365"
                value={nights}
                onChange={(e) => {
                  setNights(e.target.value)
                }}
              />
            </label>
            <span>
              {validDays
                ? end
                  ? 'Check out on ' + end
                  : 'Choose a date to see checkout.'
                : 'Use 1 to 365 whole nights.'}
            </span>
          </div>
        )}
        <div className="arrival-tabs" role="group" aria-label="Select a quote to edit">
          {offers.map((offer, i) => (
            <button type="button" key={i} aria-pressed={i === active} onClick={() => setActive(i)}>
              {offer.label.trim() || option(i)}
              <strong>{totals[i] ? euros(totals[i].cost) : '—'}</strong>
              {stay && totals[i] && <small>{euros(totals[i].upFront)} now</small>}
            </button>
          ))}
        </div>
        <div className="arrival-offers">
          {offers.map((o, i) => {
            const t = totals[i]
            const maximumAdvance = stay
              ? calculateOffer({ ...o, advance: '0', deposit: '0' }, kind, days)?.cost
              : undefined
            return (
              <fieldset key={i} data-active={active === i}>
                <legend className="sr-only">{option(i)}</legend>
                <input
                  aria-label={option(i) + ' name'}
                  className="arrival-name"
                  value={o.label}
                  placeholder={option(i)}
                  maxLength={42}
                  onChange={(e) => change(i, 'label', e.target.value)}
                />
                {stay && (
                  <label>
                    Price basis
                    <select
                      value={o.perNight ? 'night' : 'total'}
                      onChange={(e) => change(i, 'perNight', e.target.value === 'night')}
                    >
                      <option value="night">Per night</option>
                      <option value="total">Entire stay</option>
                    </select>
                  </label>
                )}
                {totalLabels.map(([key, label]) => (
                  <label key={key}>
                    {label} (€)
                    <EuroField
                      value={o[key]}
                      placeholder="Unknown"
                      base={key === 'rate'}
                      limit={key === 'advance' ? maximumAdvance : undefined}
                      onChange={(v) => change(i, key, v)}
                    />
                  </label>
                ))}
                <div className="arrival-sum">
                  {stay ? 'Stay cost' : 'Total move'}
                  <strong>{t ? euros(t.cost) : '—'}</strong>
                  {t && stay && (
                    <>
                      <span>
                        Due now incl. deposit <b>{euros(t.upFront)}</b>
                      </span>
                      <span>
                        Balance later <b>{euros(t.balance)}</b>
                      </span>
                      <span>
                        Per night <b>{euros(t.cost / days)}</b>
                      </span>
                    </>
                  )}
                  {!t && (
                    <small>
                      {validDays
                        ? 'Fill in every amount. Enter 0 for included extras.'
                        : 'Check the number of nights.'}
                    </small>
                  )}
                </div>
              </fieldset>
            )
          })}
        </div>
        {stay && (
          <p className="arrival-small">
            ¹ Enter the part of the stay cost payable at booking, excluding the deposit. We assume the full
            refundable deposit is due now. If the stay length changes, update any whole-stay quotes too.
          </p>
        )}
        <div className="arrival-verdict" aria-live="polite">
          {first && second ? (
            <>
              <span>
                {complete.length} complete quotes{example ? ' · example mode' : ''}
              </span>
              <strong>
                {first.cost === second.cost
                  ? 'The lowest offers tie at ' + euros(first.cost)
                  : first.name +
                    ' costs ' +
                    euros(second.cost - first.cost) +
                    ' less than ' +
                    second.name +
                    '.'}
              </strong>
              {stay && (
                <span>
                  Compare the cash due now as well. A refundable deposit ties up money even if you get it all
                  back.
                </span>
              )}
            </>
          ) : (
            <strong>Complete at least two quotes to compare prices.</strong>
          )}
        </div>
        {complete.length > 0 && (
          <button
            type="button"
            className="arrival-reset"
            onClick={() =>
              save(
                [
                  example ? 'Illustrative comparison' : 'Quote comparison',
                  stay ? nights + ' nights ' + date : 'International move',
                  ...offers.map((o, i) =>
                    [
                      o.label || option(i),
                      ...totalLabels.map(
                        ([key, label]) =>
                          label +
                          ': ' +
                          (o[key] ? o[key] + ' EUR' : 'unknown') +
                          (stay && key === 'rate' && o.perNight ? ' per night' : ''),
                      ),
                      totals[i]
                        ? 'Total: ' +
                          euros(totals[i].cost) +
                          (stay ? ' · Due now: ' + euros(totals[i].upFront) : '')
                        : 'Incomplete',
                    ].join('\n'),
                  ),
                ].join('\n\n'),
                'expats-fi-comparison.txt',
              )
            }
          >
            Download comparison ↓
          </button>
        )}
      </section>
      <section id="request" className="arrival-request" aria-labelledby="request-title">
        <div>
          <p className="eyebrow">Your enquiry</p>
          <h2 id="request-title">{requestTitle}</h2>
          <p>
            Fill in the details once and reuse the same request with each company. Your entries stay on this
            page until you leave. Save a copy before closing it. Nothing is sent to a provider here.
          </p>
          <div className="arrival-fields">
            {!stay && (
              <label>
                Moving from
                <input
                  value={origin}
                  placeholder="City and country"
                  onChange={(e) => setOrigin(e.target.value)}
                />
              </label>
            )}
            <label>
              {stay ? 'City or district' : 'Moving to'}
              <input
                value={destination}
                placeholder={stay ? 'City in Finland' : 'Destination city and country'}
                onChange={(e) => setDestination(e.target.value)}
              />
            </label>
            {stay ? (
              <label>
                Guests
                <input
                  value={party}
                  placeholder="Two adults and one child"
                  onChange={(e) => setParty(e.target.value)}
                />
              </label>
            ) : (
              <label>
                Preferred collection
                <input
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value)
                  }}
                />
              </label>
            )}
            {stay && <a href="#compare">Change dates and length of stay ↑</a>}
            {!stay && (
              <>
                <p>List boxes and large pieces separately. Include dimensions for anything awkward.</p>
                {inventory.map((line, i) => (
                  <div className="arrival-item" key={i}>
                    <label>
                      Qty
                      <input
                        type="number"
                        min="1"
                        step="1"
                        max="9999"
                        aria-label={'Quantity ' + (i + 1)}
                        value={line.count}
                        onChange={(e) => {
                          const v = e.target.value
                          if (/^\d{0,4}$/.test(v) && (v === '' || Number(v) > 0))
                            setInventory(inventory.map((x, j) => (j === i ? { ...x, count: v } : x)))
                        }}
                      />
                    </label>
                    <label>
                      Item {i + 1}
                      <input
                        value={line.item}
                        placeholder="Desk, 120 × 60 cm"
                        onChange={(e) =>
                          setInventory(
                            inventory.map((x, j) => (j === i ? { ...x, item: e.target.value } : x)),
                          )
                        }
                      />
                    </label>
                    <button
                      type="button"
                      aria-label={'Remove item ' + (i + 1)}
                      onClick={() => {
                        setInventory(inventory.filter((_, j) => j !== i))
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className="arrival-reset"
                  onClick={() => setInventory([...inventory, { item: '', count: '1' }])}
                >
                  + Add another item
                </button>
              </>
            )}
            <label>
              {stay ? 'Must-haves' : 'Delivery dates and access'}
              <textarea
                rows={3}
                value={notes}
                placeholder={
                  stay ? 'Two beds, late check-in, parking' : 'Third floor, small lift, keys from 12 February'
                }
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>
          </div>
        </div>
        <QuoteLetter kind={kind} message={message} />
      </section>
    </>
  )
}
