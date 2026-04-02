import { Card } from './ui/Card.jsx'
import { Input } from './ui/Input.jsx'
import { SidebarSection } from './ui/SidebarSection.jsx'
import { TogglePills } from './ui/TogglePills.jsx'
import { CalendarDays, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'

export function TenderSidebar({
  variant = 'neon',
  status = 'active',
  onStatusChange,
  quickNewCount,
}) {
  const isLight = variant === 'glass'

  const [valueRange, setValueRange] = useState(5200)
  const valueRangePct = useMemo(() => {
    const min = 10
    const max = 25000
    return Math.min(100, Math.max(0, ((valueRange - min) / (max - min)) * 100))
  }, [valueRange])

  if (isLight) {
    return (
      <div className="space-y-4">
        {/* Search Card */}
        <Card
          variant="glass"
          className="rounded-3xl bg-white/50 p-4 ring-1 ring-white/70 shadow-[0_14px_50px_rgba(17,24,39,0.08)]"
        >
          <p className="text-sm font-semibold text-zinc-900">Search Card</p>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1">
              <Input variant="light" placeholder="Search tenders..." />
            </div>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-xl border border-black/10 bg-white/65 text-zinc-700 shadow-sm"
              aria-label="Filters"
            >
              <SlidersHorizontal className="h-4.5 w-4.5" />
            </button>
          </div>
        </Card>

        {/* Filters */}
        <Card
          variant="glass"
          className="rounded-3xl bg-white/50 p-4 ring-1 ring-white/70 shadow-[0_14px_50px_rgba(17,24,39,0.08)]"
        >
          <SidebarSection title="FILTERS" variant="light">
            <div className="mt-3 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-zinc-600">Date Range</p>
                <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-700 to-fuchsia-600 px-3 py-1.5 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(79,70,229,0.22)]">
                  <CalendarDays className="h-4 w-4" />
                  Dec 14, 2025 → Jan 13, 2026
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-zinc-600">
                  Tender Status
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { label: 'Pre-Bid', value: 'pre' },
                    { label: 'Active', value: 'active' },
                    { label: 'Awarded', value: 'awarded' },
                    { label: 'Closed', value: 'closed' },
                  ].map((opt) => {
                    const active = opt.value === status
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onStatusChange?.(opt.value)}
                        className={[
                          'rounded-full px-3 py-1.5 text-xs font-semibold transition',
                          active
                            ? 'bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white shadow-[0_10px_24px_rgba(79,70,229,0.22)]'
                            : 'border border-black/10 bg-white/70 text-zinc-700 hover:bg-white/80',
                        ].join(' ')}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-zinc-600">
                  Value Range
                </p>
                <div className="space-y-3">
                  <div className="relative">
                    <div className="h-2 w-full rounded-full bg-zinc-900/10" />
                    <div
                      className="absolute left-0 top-0 h-2 rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-500"
                      style={{ width: `${valueRangePct}%` }}
                    />
                    <input
                      type="range"
                      min={10}
                      max={25000}
                      value={valueRange}
                      onChange={(e) => setValueRange(Number(e.target.value))}
                      className="absolute inset-0 w-full cursor-pointer opacity-0"
                      aria-label="Value range"
                    />
                    <div
                      className="absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-white shadow-[0_10px_20px_rgba(17,24,39,0.18)] ring-2 ring-white"
                      style={{ left: `calc(${valueRangePct}% - 10px)` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-600">
                    <span>₹10 CR</span>
                    <span>₹25,000 CR</span>
                  </div>
                </div>
              </div>
            </div>
          </SidebarSection>
        </Card>

        {/* Quick Stats */}
        <Card
          variant="glass"
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700/90 via-violet-600/80 to-fuchsia-500/75 p-4 text-white shadow-[0_18px_60px_rgba(79,70,229,0.22)] ring-1 ring-white/35"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),transparent_55%)]" />
          <p className="text-sm font-semibold text-white/90">
            Quick Stats Highlights
          </p>
          <div className="relative mt-3">
            <p className="text-4xl font-semibold leading-none">
              +{typeof quickNewCount === 'number' ? quickNewCount : 147}
            </p>
            <div className="mt-1 flex items-end justify-between gap-3">
              <p className="text-sm text-white/85">New tenders</p>
              <p className="text-xs font-semibold text-emerald-200/95">
                ↗ 23% increase from last week
              </p>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  const labelTone = 'text-zinc-200/80'
  const panelTone = 'border-white/10 bg-white/5 text-zinc-100'
  const dividerTone = 'bg-white/10'
  const rangeTone = 'text-zinc-200/70'

  return (
    <Card variant={variant} className="p-4 text-zinc-100">
      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-semibold">Search Card</p>
          <Input variant="dark" placeholder="Search tenders..." />
        </div>

        <div className={['h-px', dividerTone].join(' ')} />

        <SidebarSection title="FILTERS" variant="dark">
          <div className="space-y-4">
            <div className="space-y-2">
              <p className={['text-xs font-medium', labelTone].join(' ')}>
                Date Range
              </p>
              <div className={['rounded-xl border px-3 py-2 text-xs', panelTone].join(' ')}>
                Dec 14, 2025 → Jan 13, 2026
              </div>
            </div>

            <div className="space-y-2">
              <p className={['text-xs font-medium', labelTone].join(' ')}>
                Tender Status
              </p>
              <TogglePills
                value={status}
                onChange={onStatusChange}
                variant="dark"
                options={[
                  { label: 'Pre-Bid', value: 'pre' },
                  { label: 'Active', value: 'active' },
                  { label: 'Awarded', value: 'awarded' },
                  { label: 'Closed', value: 'closed' },
                ]}
              />
            </div>

            <div className="space-y-2">
              <p className={['text-xs font-medium', labelTone].join(' ')}>
                Value Range
              </p>
              <div className="space-y-2">
                <input
                  type="range"
                  min={10}
                  max={25000}
                  defaultValue={5200}
                  className="w-full accent-violet-400"
                />
                <div className={['flex items-center justify-between text-[11px]', rangeTone].join(' ')}>
                  <span>₹10 CR</span>
                  <span>₹25,000 CR</span>
                </div>
              </div>
            </div>
          </div>
        </SidebarSection>

        <Card variant="neon" className="p-4">
          <p className="text-xs font-semibold tracking-wide text-zinc-100/80">
            Quick Stats Highlights
          </p>
          <div className="mt-2 flex items-end justify-between">
            <div>
              <p className="text-3xl font-semibold">
                +{typeof quickNewCount === 'number' ? quickNewCount : 147}
              </p>
              <p className={['text-xs', 'text-zinc-200/70'].join(' ')}>
                New tenders
              </p>
            </div>
            <p className="text-[11px] text-emerald-300/90">↗ 23% vs last week</p>
          </div>
        </Card>
      </div>
    </Card>
  )
}

