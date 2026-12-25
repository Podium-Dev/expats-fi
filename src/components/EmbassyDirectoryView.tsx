'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

import { embassyLocations } from '@/data/embassy-locations'
import { addMapTiles, MapUnavailable } from './MapAvailability'
import { embassyBase, representationLabels } from '@/lib/embassies'
import type { Embassy } from '@/payload-types'

import { EmbassyCard } from './EmbassyCard'

type DirectoryView = 'list' | 'map'

export function EmbassyDirectoryView({
  embassies,
  initialView,
}: {
  embassies: Embassy[]
  initialView: DirectoryView
}) {
  const [page, setPage] = useState(0)
  const [letter, setLetter] = useState('')
  const filtered = embassies.filter((e) => e.country.startsWith(letter))
  const [view, setView] = useState<DirectoryView>(initialView)
  const mappedEmbassies = useMemo(
    () => embassies.filter((embassy) => embassyLocations[embassy.countryCode]),
    [embassies],
  )
  const approximateCount = mappedEmbassies.filter(
    (embassy) => embassyLocations[embassy.countryCode].precision === 'city',
  ).length

  function changeView(nextView: DirectoryView) {
    setView(nextView)
    const url = new URL(window.location.href)
    if (nextView === 'map') url.searchParams.set('view', 'map')
    else url.searchParams.delete('view')
    window.history.replaceState({}, '', url)
  }

  const viewField =
    view === 'map' ? <input form="mission-filters" type="hidden" name="view" value="map" /> : null
  if (!embassies.length) {
    return (
      <div className="empty-state">
        {viewField}
        <h2>No countries match those filters</h2>
        <p>Try a country name, capital, or remove one of the filters.</p>
      </div>
    )
  }

  return (
    <>
      {viewField}
      <div className="directory-toolbar">
        <p role="status" className="results-note">
          {view === 'list' ? filtered.length : embassies.length}{' '}
          {(view === 'list' ? filtered.length : embassies.length) === 1 ? 'country' : 'countries'} found
        </p>
        <div className="view-toggle" role="group" aria-label="Directory view">
          <button type="button" aria-pressed={view === 'list'} onClick={() => changeView('list')}>
            <ListIcon /> List
          </button>
          <button type="button" aria-pressed={view === 'map'} onClick={() => changeView('map')}>
            <MapIcon /> Map
          </button>
        </div>
      </div>
      {view === 'list' ? (
        <>
          {embassies.length > 18 && (
            <nav className="quick-links" aria-label="Countries by initial">
              {['', ...new Set(embassies.map((e) => e.country[0]))].map((l) => (
                <button
                  type="button"
                  aria-pressed={l === letter}
                  key={l}
                  onClick={() => {
                    setLetter(l)
                    setPage(0)
                  }}
                >
                  {l || 'All'}
                </button>
              ))}
            </nav>
          )}
          <div className="embassy-grid">
            {filtered.slice(page * 18, page * 18 + 18).map((embassy) => (
              <EmbassyCard embassy={embassy} key={embassy.id} />
            ))}
          </div>
          {filtered.length > 18 && (
            <nav className="quick-links" aria-label="Directory pages">
              {Array.from({ length: Math.ceil(filtered.length / 18) }, (_, i) => (
                <button
                  key={i}
                  aria-current={page === i ? 'page' : undefined}
                  onClick={() => {
                    setPage(i)
                    document.getElementById('missions')?.scrollIntoView()
                  }}
                >
                  {i + 1}
                </button>
              ))}
            </nav>
          )}
          {embassies.length > 18 && (
            <details className="action-panel">
              <summary>All country links</summary>
              <div className="quick-links">
                {embassies.map((e) => (
                  <a href={'/embassies/' + e.slug + '/'} key={e.slug}>
                    {e.country}
                  </a>
                ))}
              </div>
            </details>
          )}
        </>
      ) : (
        <EmbassyMap embassies={mappedEmbassies} approximateCount={approximateCount} />
      )}
    </>
  )
}

function EmbassyMap({ embassies, approximateCount }: { embassies: Embassy[]; approximateCount: number }) {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const [mapError, setMapError] = useState(false)

  useEffect(() => {
    if (mapError || !mapContainerRef.current || !embassies.length) return
    let disposed = false
    let map: import('leaflet').Map | undefined
    const fail = () => {
      if (!disposed) setMapError(true)
    }

    async function initialiseMap() {
      const L = await import('leaflet')
      if (disposed || !mapContainerRef.current) return
      const canvas = L.map(mapContainerRef.current, { scrollWheelZoom: false })
      map = canvas
      addMapTiles(L, canvas, fail)
      const bounds = L.latLngBounds([])
      const groups = new Map<string, Embassy[]>()
      for (const embassy of embassies) {
        const { lat, lng } = embassyLocations[embassy.countryCode]
        const key = lat.toFixed(5) + ',' + lng.toFixed(5)
        const group = groups.get(key) || []
        group.push(embassy)
        groups.set(key, group)
      }

      for (const group of groups.values()) {
        const first = group[0]
        const { lat, lng, precision } = embassyLocations[first.countryCode]
        const pin = document.createElement('span')
        pin.className =
          'embassy-map-marker' + (precision === 'city' ? ' embassy-map-marker--approximate' : '')
        pin.setAttribute('aria-hidden', 'true')
        if (group.length > 1) {
          pin.textContent = String(group.length)
        } else {
          const flag = document.createElement('span')
          flag.className = 'fi fi-' + first.countryCode.toLowerCase()
          pin.append(flag)
        }
        const title = group.map((e) => e.country).join(', ') + ' in ' + embassyBase(first)
        const marker = L.marker([lat, lng], {
          title,
          riseOnHover: true,
          icon: L.divIcon({
            html: pin,
            className: 'embassy-pin',
            iconSize: [44, 34],
            iconAnchor: [22, 34],
            popupAnchor: [0, -34],
          }),
        })
        const popup = document.createElement('div')
        for (const embassy of group) {
          const item = document.createElement('article')
          item.className = 'embassy-map-popup'
          const heading = document.createElement('strong')
          heading.textContent = embassy.country
          const type = document.createElement('span')
          type.textContent = representationLabels[embassy.representationType]
          item.append(heading, type)
          if (embassy.address) {
            const address = document.createElement('p')
            address.textContent = embassy.address
            item.append(address)
          }
          if (embassyLocations[embassy.countryCode].precision === 'city') {
            const accuracy = document.createElement('small')
            accuracy.textContent = 'Approximate location. Check the address before visiting.'
            item.append(accuracy)
          }
          const link = document.createElement('a')
          link.href = '/embassies/' + embassy.slug + '/'
          link.textContent = 'View ' + embassy.country + ' details →'
          item.append(link)
          popup.append(item)
        }
        marker
          .on('add', () => marker.getElement()?.setAttribute('aria-label', title))
          .bindPopup(popup, { maxWidth: 215, maxHeight: 295 })
          .addTo(canvas)
        bounds.extend([lat, lng])
      }
      if (groups.size === 1) {
        const { lat, lng, precision } = embassyLocations[embassies[0].countryCode]
        canvas.setView([lat, lng], precision === 'city' ? 9 : 13)
      } else {
        canvas.fitBounds(bounds, { maxZoom: 12, padding: [32, 44], animate: false })
      }
    }

    void initialiseMap().catch(fail)
    return () => {
      disposed = true
      map?.remove()
    }
  }, [embassies, mapError])
  if (!embassies.length) {
    return (
      <div className="map-empty-state">
        <MapIcon />
        <h2>No mappable offices match these filters</h2>
        <p>
          Switch to list view for the contact details. We have no confirmed map location for these results.
        </p>
      </div>
    )
  }

  if (mapError) return <MapUnavailable retry={() => setMapError(false)} />

  return (
    <div className="embassy-map-shell">
      <div className="embassy-map-meta">
        <strong>
          {embassies.length} {embassies.length === 1 ? 'office' : 'offices'} on the map
        </strong>
        <span>
          Numbers group offices at the same point.
          {approximateCount ? ` Dashed markers show approximate locations (${approximateCount}).` : ''}
        </span>
      </div>
      <div
        className="embassy-map"
        role="region"
        ref={mapContainerRef}
        aria-label="Map of embassies and official representations"
      />
    </div>
  )
}

function ListIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 5h2M8 5h9M3 10h2M8 10h9M3 15h2M8 15h9" />
    </svg>
  )
}

function MapIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="m2.5 5 5-2 5 2 5-2v12l-5 2-5-2-5 2V5Zm5-2v12m5-10v12" />
    </svg>
  )
}
