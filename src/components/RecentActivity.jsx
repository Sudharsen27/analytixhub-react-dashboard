import { Clock3 } from 'lucide-react'
import { Card } from './ui/Card.jsx'

function TagPill({ tag }) {
  const tones = {
    Highway: 'bg-violet-600/20 text-violet-700 ring-violet-300/70',
    'Smart City': 'bg-sky-600/18 text-sky-700 ring-sky-300/70',
  }
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none ring-1',
        tones[tag] ?? 'bg-indigo-600/16 text-indigo-700 ring-indigo-300/70',
      ].join(' ')}
    >
      {tag}
    </span>
  )
}

function ActivityRow({ item, isLast }) {
  return (
    <div className={['py-3', isLast ? '' : 'border-b border-black/5'].join(' ')}>
      <TagPill tag={item.tag} />

      <div className="mt-2 space-y-1">
        <p className="text-sm font-semibold text-zinc-900">{item.title}</p>
        <p className="text-xs font-medium text-zinc-700/70">{item.org}</p>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-zinc-900">{item.value}</p>
        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-700/70">
          <Clock3 className="h-3.5 w-3.5" />
          {item.time}
        </span>
      </div>
    </div>
  )
}

export function RecentActivity({ items }) {
  return (
    <Card
      variant="glass"
      className={[
        'overflow-hidden rounded-3xl p-0',
        'bg-[radial-gradient(circle_at_20%_10%,rgba(167,139,250,0.22),transparent_45%),radial-gradient(circle_at_90%_20%,rgba(232,121,249,0.18),transparent_45%),radial-gradient(circle_at_50%_100%,rgba(59,130,246,0.10),transparent_55%)]',
        'ring-1 ring-white/65 shadow-[0_18px_70px_rgba(17,24,39,0.12)]',
      ].join(' ')}
    >
      <div className="px-5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-zinc-900">Recent Activity</p>
            <p className="text-xs font-medium text-zinc-700/70">
              Latest Opportunities
            </p>
          </div>
          <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]" />
        </div>
      </div>

      <div className="px-5 pb-5 pt-3">
        <div className="rounded-2xl bg-white/62 ring-1 ring-white/70 shadow-[0_10px_30px_rgba(17,24,39,0.06)]">
          <div className="relative px-4">
            {/* left vertical guide line like reference */}
            <div className="pointer-events-none absolute bottom-3 left-4 top-3 w-px bg-black/5" />

            <div className="pl-4">
              {items.map((it, idx) => (
                <ActivityRow
                  key={it.id ?? idx}
                  item={it}
                  isLast={idx === items.length - 1}
                />
              ))}
            </div>
          </div>

          <div className="px-4 pb-4 pt-3">
            <button
              type="button"
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(79,70,229,0.25)]"
            >
              View All Tenders →
            </button>
          </div>
        </div>
      </div>
    </Card>
  )
}

