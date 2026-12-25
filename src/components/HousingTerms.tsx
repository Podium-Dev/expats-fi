'use client'

import { useState } from 'react'
import { housingTerms } from '@/lib/housing-terms'
import './housing-terms.css'

const examples = {
  Rent: '2h + kk + kph, vuokra 920 €/kk, vesimaksu 22 €/kk, vakuus 1 kk',
  Buy: '3h + avok + s, myyntihinta 150 000 €, velaton hinta 175 000 €, hoitovastike, rahoitusvastike',
}
export function HousingTerms() {
  const [text, setText] = useState(examples.Rent)
  const terms = housingTerms(text)
  return (
    <section className="housing-terms" id="read-ad" aria-labelledby="read-ad-title">
      <h2 id="read-ad-title">Read a Finnish housing advert</h2>
      <p>
        Try a fictional example or replace it with a short excerpt. Leave out names and addresses. This lookup
        runs in your browser and doesn’t save the text.
      </p>
      <div className="housing-terms__actions">
        {Object.entries(examples).map(([name, value]) => (
          <button type="button" key={name} onClick={() => setText(value)}>
            {name} example
          </button>
        ))}
        <button type="button" onClick={() => setText('')}>
          Clear
        </button>
      </div>
      <label htmlFor="housing-terms-input">Words from the listing</label>
      <textarea
        id="housing-terms-input"
        lang="fi"
        autoComplete="off"
        spellCheck={false}
        rows={3}
        maxLength={800}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p role="status">
        {!text.trim()
          ? 'Enter a term such as avok.'
          : terms.length
            ? terms.length +
              (terms.length === 1 ? ' term found' : ' terms found') +
              ' · Check the meaning against the full advert.'
            : 'No familiar terms found. Try the short room list or a single Finnish word.'}
      </p>
      {terms.length > 0 && (
        <dl>
          {terms.map(({ term, meaning }) => (
            <div key={term}>
              <dt lang="fi">{term}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}
