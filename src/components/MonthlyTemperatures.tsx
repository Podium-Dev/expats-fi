import temperatures from '@/data/temperature-normals.json'
import './monthly-temperatures.css'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// Finnish Meteorological Institute, 1991–2020 monthly mean air temperature (TAP1M).
// https://opendata.fmi.fi/wfs?request=getFeature&storedquery_id=fmi::observations::weather::monthly::30year::timevaluepair&bbox=19,59,32,71&parameters=TAP1M
export function MonthlyTemperatures() {
  return (
    <section className="daylight normals" id="temperatures" aria-labelledby="normals-heading">
      <h2 id="normals-heading">Monthly temperatures in Finland</h2>
      <p>Open any two stations to compare them. Each figure is the average temperature in °C, including nights, for that month over 1991–2020.</p>
      {Object.entries(temperatures).map(([station, values]) => (
        <details key={station} open={station === 'Helsinki Kaisaniemi'}>
          <summary>{station}</summary>
          <dl>
            {values.map((value, i) => (
              <div key={months[i]} className={value < 0 ? 'normals__cold' : ''}>
                <dt>{months[i]}</dt>
                <dd>{value.toFixed(1).replace('-', '−')}°</dd>
              </div>
            ))}
          </dl>
        </details>
      ))}
      <p>Source <a href="https://www.ilmatieteenlaitos.fi/ilmastollinen-vertailukausi">Finnish Meteorological Institute, climate normals</a>. Monthly station data from FMI open data, retrieved 27 December 2026 and formatted by Expats.fi under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
    </section>
  )
}
