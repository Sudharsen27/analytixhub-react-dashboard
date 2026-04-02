import { useEffect, useMemo, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapContainer, Marker, Polyline, TileLayer, Tooltip } from 'react-leaflet'
import { Card } from './ui/Card.jsx'
import { TogglePills } from './ui/TogglePills.jsx'

const CITIES = [
  { name: 'Delhi', lat: 28.6139, lng: 77.209 },
  { name: 'Mumbai', lat: 19.076, lng: 72.8777 },
  { name: 'Bengaluru', lat: 12.9716, lng: 77.5946 },
  { name: 'Hyderabad', lat: 17.385, lng: 78.4867 },
  { name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
  { name: 'Chennai', lat: 13.0827, lng: 80.2707 },
  { name: 'Ahmedabad', lat: 23.0225, lng: 72.5714 },
  { name: 'Jaipur', lat: 26.9124, lng: 75.7873 },
]

function ProgressRow({ label, value, pct }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-zinc-900">{label}</span>
        <span className="font-semibold text-zinc-900">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-900/10">
        <div
          className="h-full rounded-full bg-indigo-600/70"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export function GeographicDistribution() {
  const [metric, setMetric] = useState('value')
  const [isClient, setIsClient] = useState(false)

  const config = useMemo(
    () => ({
      topRegions: {
        value: [
          { label: 'Maharashtta', value: '430K', pct: 100 },
          { label: 'Gujarat', value: '300K', pct: 70 },
          { label: 'Karnataka', value: '230K', pct: 54 },
        ],
        count: [
          { label: 'Maharashtta', value: '430', pct: 100 },
          { label: 'Gujarat', value: '300', pct: 70 },
          { label: 'Karnataka', value: '230', pct: 54 },
        ],
        growth: [
          { label: 'Maharashtta', value: '+9.1%', pct: 91 },
          { label: 'Gujarat', value: '+7.2%', pct: 72 },
          { label: 'Karnataka', value: '+5.6%', pct: 56 },
        ],
      },
    }),
    [],
  )

  useEffect(() => {
    setIsClient(true)
  }, [])

  const metricStyle = useMemo(() => {
    const styles = {
      value: { color: '#4f46e5', weight: 3.2, opacity: 0.85, dashArray: '8 7' },
      count: { color: '#0ea5e9', weight: 2.8, opacity: 0.86, dashArray: '6 8' },
      growth: { color: '#a855f7', weight: 2.8, opacity: 0.84, dashArray: '7 9' },
    }
    return styles[metric] ?? styles.value
  }, [metric])

  const cityIcon = useMemo(
    () =>
      L.divIcon({
        className: 'light-city-icon',
        html: '<span class="light-city-dot"></span>',
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      }),
    [],
  )

  const topRows = config.topRegions[metric] ?? config.topRegions.value
  const hub = CITIES[0]
  const routes = CITIES.slice(1)

  return (
    <Card
      variant="glass"
      className={[
        'overflow-hidden rounded-3xl',
        'bg-[radial-gradient(circle_at_20%_25%,rgba(99,102,241,0.18),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(168,85,247,0.18),transparent_45%),radial-gradient(circle_at_50%_90%,rgba(59,130,246,0.14),transparent_45%)]',
        'shadow-[0_14px_50px_rgba(17,24,39,0.10)] ring-1 ring-white/25',
      ].join(' ')}
    >
      <div className="px-5 pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-base font-semibold text-zinc-900">
            Geographic Distribution
          </p>

          <TogglePills
            variant="light"
            value={metric}
            onChange={setMetric}
            options={[
              { label: 'Value', value: 'value' },
              { label: 'Count', value: 'count' },
              { label: 'Growth', value: 'growth' },
            ]}
          />
        </div>
      </div>

      <div className="px-5 pb-5 pt-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_280px]">
          {/* Map side */}
          <div className="relative overflow-hidden rounded-3xl bg-white/35 ring-1 ring-white/55">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_55%,rgba(59,130,246,0.22),transparent_55%),radial-gradient(circle_at_74%_35%,rgba(168,85,247,0.22),transparent_55%),radial-gradient(circle_at_40%_80%,rgba(99,102,241,0.16),transparent_55%)]" />

            <div className="relative h-[320px] sm:h-[340px] lg:h-[360px]">
              <div className="pointer-events-none absolute inset-0 z-[450] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.04),rgba(255,255,255,0.28))]" />
              <div className="pointer-events-none absolute inset-0 z-[455] bg-[linear-gradient(to_right,rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.35)_1px,transparent_1px)] bg-[size:34px_34px] opacity-[0.08]" />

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
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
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
                        className: 'light-network-route',
                      }}
                    />
                  ))}

                  {CITIES.map((city) => (
                    <Marker key={city.name} position={[city.lat, city.lng]} icon={cityIcon}>
                      <Tooltip
                        direction="top"
                        offset={[0, -8]}
                        className="light-city-tooltip"
                        opacity={0.98}
                      >
                        {city.name}
                      </Tooltip>
                    </Marker>
                  ))}
                </MapContainer>
              ) : (
                <div className="grid h-full place-items-center bg-white/45 text-xs tracking-wide text-zinc-700/75">
                  Loading map...
                </div>
              )}
            </div>
          </div>

          {/* Right list card */}
          <Card
            variant="glass"
            className="rounded-3xl bg-white/35 p-4 ring-1 ring-white/55"
          >
            <p className="text-sm font-semibold text-zinc-900">Top Regions List</p>
            <div className="mt-4 space-y-4">
              {topRows.map((r) => (
                <ProgressRow key={r.label} label={r.label} value={r.value} pct={r.pct} />
              ))}
            </div>
          </Card>
        </div>
      </div>
      <style>{`
        .light-network-route {
          stroke-linecap: round;
          stroke-dashoffset: 0;
          animation: lightRouteFlow 1.7s linear infinite;
          filter: drop-shadow(0 0 4px rgba(79, 70, 229, 0.35));
        }
        .leaflet-container {
          background: #f3f6ff;
          font-family: inherit;
        }
        .leaflet-pane,
        .leaflet-control-container {
          z-index: 400;
        }
        .leaflet-tile {
          filter: saturate(0.95) brightness(1.05) contrast(1.02);
        }
        .light-city-icon {
          background: transparent;
          border: 0;
        }
        .light-city-dot {
          display: block;
          width: 12px;
          height: 12px;
          border-radius: 9999px;
          background: #4f46e5;
          border: 1px solid rgba(255, 255, 255, 0.95);
          box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.16), 0 0 14px rgba(79, 70, 229, 0.55);
          animation: lightCityPulse 1.8s ease-in-out infinite;
        }
        .light-city-tooltip {
          background: rgba(255, 255, 255, 0.96);
          border: 1px solid rgba(79, 70, 229, 0.28);
          color: #1f2937;
          border-radius: 8px;
          box-shadow: 0 8px 18px rgba(17, 24, 39, 0.12);
        }
        .light-city-tooltip::before {
          border-top-color: rgba(79, 70, 229, 0.28) !important;
        }
        @keyframes lightRouteFlow {
          to {
            stroke-dashoffset: -30;
          }
        }
        @keyframes lightCityPulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.95;
          }
          50% {
            transform: scale(1.18);
            opacity: 1;
          }
        }
      `}</style>
    </Card>
  )
}

