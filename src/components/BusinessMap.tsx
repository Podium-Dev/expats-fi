'use client'
import { addMapTiles } from './MapAvailability'
import { useEffect, useRef, useState } from 'react'
const centres: Record<string, [number, number]> = {
  Helsinki: [60.17, 24.94],
  Espoo: [60.205, 24.656],
  Vantaa: [60.293, 25.04],
  Turku: [60.451, 22.267],
  Oulu: [65.01, 25.47],
  Tampere: [61.498, 23.76],
  Pori: [61.486, 21.798],
  Nokia: [61.48, 23.5],
  Lahti: [60.98, 25.66],
  Järvenpää: [60.475, 25.09],
}
export function BusinessMap({ areas }: { areas: { city: string; count: number; href: string }[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!open || failed) return
    let active = true
    let map: import('leaflet').Map | undefined
    import('leaflet')
      .then((L) => {
        if (!active || !ref.current) return
        map = L.map(ref.current, { scrollWheelZoom: false })
        addMapTiles(L, map, () => {
          if (active) setFailed(true)
        })
        const bounds = L.latLngBounds([])
        for (const area of areas) {
          const point = centres[area.city]
          if (!Array.isArray(point)) continue
          bounds.extend(point)
          const a = document.createElement('a')
          a.href = area.href
          a.textContent = area.city + ' · ' + area.count + ' listings'
          L.circleMarker(point, { radius: 10, color: '#003580', fillOpacity: 0.75 })
            .bindTooltip(area.city)
            .bindPopup(a)
            .addTo(map)
        }
        if (bounds.isValid()) map.fitBounds(bounds, { maxZoom: 11, padding: [25, 25] })
      })
      .catch(() => setFailed(true))
    return () => {
      active = false
      map?.remove()
    }
  }, [areas, open, failed])
  if (!areas.some((a) => Array.isArray(centres[a.city]))) return null
  return (
    <details className="action-panel" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>Map of service areas</summary>
      <p>
        Markers show city centres, not shop entrances. Choose a city to filter the directory. Tiles load from
        OpenStreetMap.
      </p>
      {open && failed && (
        <p role="status">
          Map unavailable. Choose a city below or{' '}
          <button type="button" onClick={() => setFailed(false)}>
            retry the map
          </button>
          .
        </p>
      )}
      {open && !failed && <div ref={ref} style={{ height: 340, isolation: 'isolate' }} />}
      <div className="quick-links">
        {areas.map((a) => (
          <a key={a.city} href={a.href}>
            {a.city} ({a.count})
          </a>
        ))}
      </div>
    </details>
  )
}
