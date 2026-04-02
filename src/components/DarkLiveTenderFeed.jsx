import { Card } from './ui/Card.jsx'

function TagPill({ text }) {
  const tones = {
    NEW: 'bg-cyan-500/15 text-cyan-100 ring-cyan-300/25 shadow-[0_0_16px_rgba(34,211,238,0.15)]',
    BID: 'bg-rose-500/15 text-rose-100 ring-rose-300/25 shadow-[0_0_16px_rgba(244,63,94,0.14)]',
    UPD: 'bg-violet-500/15 text-violet-100 ring-violet-300/25 shadow-[0_0_16px_rgba(167,139,250,0.14)]',
    PRE: 'bg-sky-500/15 text-sky-100 ring-sky-300/25 shadow-[0_0_16px_rgba(56,189,248,0.12)]',
    AWD: 'bg-emerald-500/15 text-emerald-50 ring-emerald-300/25 shadow-[0_0_16px_rgba(16,185,129,0.12)]',
    CLO: 'bg-zinc-500/20 text-zinc-100 ring-white/15',
  }

  return (
    <span
      className={[
        'inline-flex items-center rounded-lg px-2 py-1 text-[11px] font-semibold tracking-wide ring-1',
        tones[text] ?? tones.NEW,
      ].join(' ')}
    >
      {text}
    </span>
  )
}

function Accent({ tag }) {
  const tones = {
    NEW: 'from-cyan-400/90 to-cyan-400/0',
    BID: 'from-rose-500/90 to-rose-500/0',
    UPD: 'from-violet-400/90 to-violet-400/0',
    PRE: 'from-sky-400/90 to-sky-400/0',
    AWD: 'from-emerald-400/90 to-emerald-400/0',
    CLO: 'from-zinc-300/70 to-zinc-300/0',
  }
  return (
    <span
      className={[
        'absolute left-0 top-0 h-full w-1.5 rounded-l-2xl bg-gradient-to-b',
        tones[tag] ?? tones.NEW,
      ].join(' ')}
    />
  )
}

export function DarkLiveTenderFeed({ items }) {
  return (
    <Card
      variant="neon"
      className="relative overflow-hidden bg-zinc-950/35 p-4"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(232,121,249,0.10),transparent_40%),radial-gradient(circle_at_15%_30%,rgba(34,211,238,0.10),transparent_45%)]" />

      <div className="relative flex items-center justify-between gap-3">
        <p className="text-sm font-semibold tracking-wide text-zinc-100/90">
          LIVE TENDER FEED
        </p>
        <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_18px_rgba(232,121,249,0.55)]" />
      </div>

      <div className="relative mt-4 space-y-3">
        {items.map((it) => (
          <div
            key={it.id}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
          >
            <Accent tag={it.tag} />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-zinc-100/90">
                  {it.title}
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-100">
                  {it.value}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <TagPill text={it.tag} />
                <span className="text-[11px] text-zinc-200/60">{it.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="relative mt-4 w-full rounded-xl border border-cyan-300/20 bg-cyan-500/10 px-3 py-2 text-sm font-semibold tracking-wide text-cyan-100 hover:bg-cyan-500/15"
      >
        VIEW ALL TENDERS →
      </button>
    </Card>
  )
}

