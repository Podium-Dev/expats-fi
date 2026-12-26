'use client'

import Link from 'next/link'
import { useState } from 'react'
import { clockTime, daylight, daylightCities, duration, outsideHours, validDay } from '@/lib/daylight'
import './daylight-planner.css'

const timeOptions = Array.from({ length: 48 }, (_, index) => index * 30)
const formatDay = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' })

export function DaylightPlanner({ today }: { today: string }) {
  const [day, setDay] = useState(today)
  const [start, setStart] = useState(9 * 60)
  const [end, setEnd] = useState(17 * 60)
  const valid = validDay(day)
  const year = (valid ? day : today).slice(0, 4)
  const formatted = valid ? formatDay.format(new Date(day + 'T12:00:00Z')) : ''
  return (
    <section className="daylight" id="daylight" aria-labelledby="daylight-heading">
      <h2 id="daylight-heading">How much daylight will I get?</h2>
      <p>
        Compare sunrise and sunset across six cities. Choose your work or school hours to see how much of the
        day falls outside them.
      </p>
      <noscript>
        <style>{'.daylight__controls{display:none}'}</style>
      </noscript>
      <div className="daylight__controls">
        <div className="daylight__inputs">
          <label>
            Date in Finland
            <input
              type="date"
              min="2000-01-01"
              max="2099-12-31"
              required
              value={day}
              onChange={(e) => setDay(e.target.value)}
            />
          </label>
          <label>
            Start
            <select value={start} onChange={(e) => setStart(Number(e.target.value))}>
              {timeOptions.map((t) => (
                <option key={t} value={t}>
                  {clockTime(t)}
                </option>
              ))}
            </select>
          </label>
          <label>
            Finish
            <select value={end} onChange={(e) => setEnd(Number(e.target.value))}>
              {timeOptions.map((t) => (
                <option key={t} value={t}>
                  {clockTime(t)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="daylight__dates">
          <button type="button" onClick={() => setDay(today)}>
            Today
          </button>
          <button type="button" onClick={() => setDay(year + '-06-21')}>
            21 June
          </button>
          <button type="button" onClick={() => setDay(year + '-12-21')}>
            21 December
          </button>
        </div>
      </div>
      <p className="daylight__summary" role="status">
        {!valid
          ? 'Choose a date between 2000 and 2099.'
          : start >= end
            ? 'Choose a finish time later on the same day.'
            : `${formatted} · Finnish time · ${clockTime(start)}–${clockTime(end)}`}
      </p>
      {valid && start < end && (
        <div className="daylight__results">
          {daylightCities.map((city) => {
            const { rise, set, length } = daylight(day, city)
            const { before, after } = outsideHours(rise, set, start, end)
            return (
              <div key={city.name} className="daylight__city">
                <h3>
                  <Link href={'/cities/' + city.name.toLowerCase() + '/'}>{city.name}</Link>
                  <span>{duration(length)}</span>
                </h3>
                <div aria-hidden="true" className="daylight__bar">
                  <span style={{ left: rise / 14.4 + '%', right: Math.max(0, 1440 - set) / 14.4 + '%' }} />
                  <i style={{ left: start / 14.4 + '%', right: (1440 - end) / 14.4 + '%' }} />
                </div>
                <p>
                  Sunrise {clockTime(rise)} · Sunset {clockTime(set)}
                  {set >= 1440 && ' next day'}
                </p>
                <p>
                  {before + after > 0
                    ? `${duration(before)} before · ${duration(after)} after`
                    : 'All daylight falls within your hours.'}
                </p>
              </div>
            )
          })}
        </div>
      )}
      <p>
        Gold marks daylight on a midnight-to-midnight clock. Stripes show your hours. In Oulu the sun can set
        after midnight. Totals include those extra minutes.
      </p>
      <details>
        <summary>How the estimates work</summary>
        <p>
          We use approximate city-centre coordinates, the{' '}
          <a href="https://aa.usno.navy.mil/faq/sun_approx">US Naval Observatory’s solar calculations</a> and
          its <a href="https://aa.usno.navy.mil/faq/RST_defs">standard sunrise and sunset horizon</a>. Times
          are rounded to the nearest minute in the Helsinki time zone. Clock changes follow your device’s
          time-zone data.
        </p>
        <p>
          We count from sunrise to the next sunset. Twilight can give you more light. Hills, clouds and
          buildings can change what you see. Allow a few minutes either way and check the{' '}
          <a href="https://en.ilmatieteenlaitos.fi/warnings/">local weather warnings</a> before heading out.
        </p>
      </details>
    </section>
  )
}
