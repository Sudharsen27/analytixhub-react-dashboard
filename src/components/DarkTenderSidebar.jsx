import { ChevronDown, Search } from 'lucide-react'
import { Card } from './ui/Card.jsx'
import { TogglePills } from './ui/TogglePills.jsx'

function SectionHeader({ title, collapsed = false }) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-xs font-semibold tracking-widest text-zinc-100/85">
        {title}
      </p>
      <ChevronDown
        className={[
          'h-4 w-4 text-zinc-200/60 transition',
          collapsed ? '-rotate-90' : '',
        ].join(' ')}
      />
    </div>
  )
}

function NeonInput({ placeholder }) {
  return (
    <label className="relative block">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-200/40" />
      <input
        placeholder={placeholder}
        className={[
          'w-full rounded-xl border px-3 py-2 pl-9 text-sm text-zinc-100 placeholder:text-zinc-300/35 outline-none',
          'border-white/10 bg-white/5',
          'focus:ring-2 focus:ring-cyan-400/25',
        ].join(' ')}
      />
    </label>
  )
}

function CheckRow({ label, checked = false }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-zinc-100/80">
      <span
        className={[
          'grid h-5 w-5 place-items-center rounded-md border',
          checked
            ? 'border-cyan-300/40 bg-cyan-400/15 shadow-[0_0_18px_rgba(34,211,238,0.25)]'
            : 'border-white/12 bg-white/4',
        ].join(' ')}
      >
        {checked ? <span className="h-2.5 w-2.5 rounded-sm bg-cyan-300" /> : null}
      </span>
      <span className="select-none">{label}</span>
    </label>
  )
}

export function DarkTenderSidebar({ status = 'active', onStatusChange }) {
  return (
    <Card
      variant="solid"
      className={[
        'relative overflow-hidden p-4',
        'bg-[radial-gradient(circle_at_25%_15%,rgba(34,211,238,0.10),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(168,85,247,0.10),transparent_50%)]',
        'ring-1 ring-white/12',
      ].join(' ')}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-semibold tracking-wide text-zinc-100/90">
            SEARCH MATRIX
          </p>
          <NeonInput placeholder="Enter project ID or keywords..." />
        </div>

        <div className="h-px bg-white/10" />

        <div className="space-y-4">
          <div className="space-y-3">
            <SectionHeader title="PROJECT TYPE" />
            <div className="space-y-2 pl-1">
              <CheckRow label="Infrastructure" checked />
              <CheckRow label="Conciliation" />
              <CheckRow label="Electric" />
              <CheckRow label="Building" />
            </div>
          </div>

          <div className="space-y-3">
            <SectionHeader title="VALUE RANGE" />
            <div className="space-y-2 pl-1">
              <CheckRow label="10 - 20,000" />
              <CheckRow label="15000 - 25000" />
              <CheckRow label="Plus" />
            </div>
          </div>

          <div className="space-y-3">
            <SectionHeader title="STATUS" collapsed />
            <TogglePills
              value={status}
              onChange={onStatusChange}
              variant="dark"
              className="w-full justify-start"
              options={[
                { label: 'Pre-Bid', value: 'pre' },
                { label: 'Active', value: 'active' },
                { label: 'Awarded', value: 'awarded' },
                { label: 'Closed', value: 'closed' },
              ]}
            />
          </div>

          <div className="space-y-3">
            <SectionHeader title="VALUE THRESHOLD" />
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <input
                defaultValue="10"
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-100 outline-none focus:ring-2 focus:ring-cyan-400/20"
              />
              <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-100/70">
                CR
              </div>
            </div>

            <div className="grid grid-cols-[1fr_auto] gap-2">
              <input
                defaultValue="25000"
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-100 outline-none focus:ring-2 focus:ring-cyan-400/20"
              />
              <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-100/70">
                CR
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

