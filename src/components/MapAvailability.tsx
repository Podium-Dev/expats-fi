import type { Map as LeafletMap } from 'leaflet'

// A single tile failure should not hide a usable map. Wait for the visible
// batch to finish, then fall back if none of its images loaded.
export function addMapTiles(L: typeof import('leaflet'), map: LeafletMap, onFailure: () => void) {
  let loaded = 0
  let failed = 0
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  })
    .on('loading', () => {
      loaded = 0
      failed = 0
    })
    .on('tileload', () => {
      loaded++
    })
    .on('tileerror', () => {
      failed++
    })
    .on('load', () => {
      if (failed && !loaded && !map.getContainer().querySelector('.leaflet-tile-loaded')) onFailure()
    })
    .addTo(map)
}

export function MapUnavailable({ retry, compact = false }: { retry: () => void; compact?: boolean }) {
  return (
    <div className="map-unavailable" data-compact={compact || undefined}>
      <strong role="status">Map unavailable</strong>
      <p>
        {compact
          ? 'Use the venue address or directions link instead.'
          : 'The list is still available. You can try the map again at any time.'}
      </p>
      <button type="button" className="button button--small" onClick={retry}>
        Retry map
      </button>
    </div>
  )
}
