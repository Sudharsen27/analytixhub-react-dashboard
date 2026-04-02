import { Card } from './Card.jsx'

export function StatCard({
  variant = 'default',
  title,
  value,
  delta,
  icon: Icon,
  accent = 'violet',
}) {
  const accents = {
    violet: 'from-violet-500/25 to-fuchsia-500/10',
    cyan: 'from-cyan-400/25 to-sky-400/10',
    emerald: 'from-emerald-400/25 to-lime-400/10',
    rose: 'from-rose-400/25 to-pink-400/10',
  }

  return (
    <Card
      variant={variant}
      className={[
        'relative overflow-hidden p-4',
        variant === 'glass' ? 'text-zinc-900' : '',
      ].join(' ')}
    >
      <div
        className={[
          'pointer-events-none absolute inset-0 opacity-100',
          `bg-gradient-to-br ${accents[accent] ?? accents.violet}`,
        ].join(' ')}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-wide opacity-80">{title}</p>
          <p className="text-2xl font-semibold leading-none">{value}</p>
          {delta ? (
            <p className="text-[11px] opacity-75">{delta}</p>
          ) : (
            <span className="block h-[14px]" />
          )}
        </div>
        {Icon ? (
          <div className="rounded-xl bg-white/10 p-2 ring-1 ring-white/15">
            <Icon className="h-5 w-5" />
          </div>
        ) : null}
      </div>
    </Card>
  )
}

