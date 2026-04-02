import { useEffect, useMemo, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapContainer, Marker, Polyline, TileLayer, Tooltip } from 'react-leaflet'
import { Card } from './ui/Card.jsx'
import { TogglePills } from './ui/TogglePills.jsx'

const CITIES = [
  { name: 'Delhi', lat: 28.6139, lng: 77.209, level: 'high' },
  { name: 'Mumbai', lat: 19.076, lng: 72.8777, level: 'mid' },
  { name: 'Bengaluru', lat: 12.9716, lng: 77.5946, level: 'high' },
  { name: 'Hyderabad', lat: 17.385, lng: 78.4867, level: 'mid' },
  { name: 'Kolkata', lat: 22.5726, lng: 88.3639, level: 'high' },
  { name: 'Chennai', lat: 13.0827, lng: 80.2707, level: 'low' },
  { name: 'Ahmedabad', lat: 23.0225, lng: 72.5714, level: 'mid' },
  { name: 'Jaipur', lat: 26.9124, lng: 75.7873, level: 'low' },
  { name: 'Guwahati', lat: 26.1445, lng: 91.7362, level: 'mid' },
]

export function DarkTerritorialMap() {
  const [metric, setMetric] = useState('value')
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const metricStyle = useMemo(() => {
    const styles = {
      value: { color: '#22d3ee', weight: 3.1, opacity: 0.92, dashArray: '9 7' },
      count: { color: '#38bdf8', weight: 2.8, opacity: 0.9, dashArray: '7 8' },
      density: { color: '#a78bfa', weight: 2.8, opacity: 0.88, dashArray: '6 9' },
    }
    return styles[metric] ?? styles.value
  }, [metric])

  const cityIcon = useMemo(
    () =>
      L.divIcon({
        className: 'city-glow-icon',
        html: '<span class="city-glow-dot"></span>',
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      }),
    [],
  )

  const hub = CITIES[0]
  const routes = CITIES.slice(1)

  return (
    <Card variant="neon" className="p-4 md:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-semibold tracking-[0.12em] text-zinc-100/90 sm:text-sm">
          TERRITORIAL DISTRIBUTION MAP
        </p>

        <TogglePills
          value={metric}
          onChange={setMetric}
          variant="dark"
          className="bg-white/3"
          activeClassName="bg-cyan-500/20 text-cyan-100 ring-1 ring-cyan-300/25 shadow-[0_0_18px_rgba(34,211,238,0.15)]"
          inactiveClassName="text-zinc-200/65 hover:bg-white/6"
          options={[
            { label: 'VALUE', value: 'value' },
            { label: 'COUNT', value: 'count' },
            { label: 'DENSITY', value: 'density' },
          ]}
        />
      </div>

      <div className="relative mt-4 overflow-hidden rounded-2xl border border-cyan-300/15 bg-[linear-gradient(135deg,rgba(5,12,23,0.95),rgba(17,26,44,0.9))] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_14px_40px_rgba(2,6,23,0.55)]">
        <div className="relative aspect-[16/10] min-h-[300px] overflow-hidden rounded-2xl">
          <div className="pointer-events-none absolute inset-0 z-[450] bg-[radial-gradient(circle_at_34%_32%,rgba(34,211,238,0.18),transparent_60%),radial-gradient(circle_at_70%_48%,rgba(167,139,250,0.16),transparent_58%),linear-gradient(to_bottom,rgba(2,6,23,0.08),rgba(2,6,23,0.45))]" />
          <div className="pointer-events-none absolute inset-0 z-[455] bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:34px_34px] opacity-25" />
          <div className="pointer-events-none absolute inset-x-0 top-[34%] z-[460] h-10 bg-cyan-300/10 blur-xl" />

          {isClient ? (
            <MapContainer
              center={[22.9, 79.4]}
              zoom={5}
              minZoom={4}
              maxZoom={7}
              zoomControl={false}
              attributionControl={false}
              scrollWheelZoom={false}
              className="h-full w-full"
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution='&copy; OpenStreetMap contributors &copy; CARTO'
              />

              {routes.map((city) => (
                <Polyline
                  key={city.name}
                  positions={[
                    [hub.lat, hub.lng],
                    [city.lat, city.lng],
                  ]}
                  pathOptions={{
                    color: metricStyle.color,
                    weight: metricStyle.weight,
                    opacity: metricStyle.opacity,
                    dashArray: metricStyle.dashArray,
                    className: 'network-route',
                  }}
                />
              ))}

              {CITIES.map((city) => (
                <Marker key={city.name} position={[city.lat, city.lng]} icon={cityIcon}>
                  <Tooltip
                    direction="top"
                    offset={[0, -8]}
                    className="city-tooltip"
                    opacity={0.98}
                  >
                    {city.name}
                  </Tooltip>
                </Marker>
              ))}
            </MapContainer>
          ) : (
            <div className="grid h-full place-items-center bg-zinc-950/60 text-xs tracking-wide text-zinc-300/70">
              Loading map...
            </div>
          )}
        </div>

        {/* legend (separate, covered) */}
        <div className="border-t border-white/10 bg-zinc-950/75 px-3 py-3 text-[11px] text-zinc-200/75 backdrop-blur sm:px-4">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <span className="font-medium text-zinc-200/60">Map Legend</span>
            {[
              { c: 'bg-cyan-400', t: '< 150' },
              { c: 'bg-sky-400', t: '150 - 200' },
              { c: 'bg-violet-400', t: '200 - 300' },
              { c: 'bg-fuchsia-400', t: '> 300' },
            ].map((x) => (
              <span key={x.t} className="inline-flex items-center gap-2">
                <span className={['h-2.5 w-2.5 rounded-full', x.c].join(' ')} />
                <span className="font-medium">{x.t}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .network-route {
          stroke-linecap: round;
          stroke-dashoffset: 0;
          animation: routeFlow 1.7s linear infinite;
          filter: drop-shadow(0 0 6px rgba(34, 211, 238, 0.75));
        }
        .leaflet-container {
          background: #050b17;
          font-family: inherit;
        }
        .leaflet-pane,
        .leaflet-control-container {
          z-index: 400;
        }
        .leaflet-tile {
          filter: saturate(1.05) brightness(0.72) contrast(1.18) hue-rotate(8deg);
        }
        .city-glow-icon {
          background: transparent;
          border: 0;
        }
        .city-glow-dot {
          display: block;
          width: 12px;
          height: 12px;
          border-radius: 9999px;
          background: #22d3ee;
          border: 1px solid rgba(8, 15, 28, 0.85);
          box-shadow: 0 0 0 4px rgba(34, 211, 238, 0.18), 0 0 18px rgba(34, 211, 238, 0.95);
          animation: cityPulse 1.8s ease-in-out infinite;
        }
        .city-tooltip {
          background: rgba(7, 16, 31, 0.95);
          border: 1px solid rgba(34, 211, 238, 0.35);
          color: #d8f7ff;
          border-radius: 8px;
          box-shadow: 0 6px 16px rgba(3, 8, 20, 0.45);
        }
        .city-tooltip::before {
          border-top-color: rgba(34, 211, 238, 0.35) !important;
        }
        @keyframes routeFlow {
          to {
            stroke-dashoffset: -32;
          }
        }
        @keyframes cityPulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.95;
          }
          50% {
            transform: scale(1.22);
            opacity: 1;
          }
        }
      `}</style>
    </Card>
  )
}

