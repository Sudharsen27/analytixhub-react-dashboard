import { Badge } from './ui/Badge.jsx'
import { Card } from './ui/Card.jsx'

export function FeedList({ title, subtitle, items, variant = 'neon' }) {
  const textTone = variant === 'glass' ? 'text-zinc-900' : 'text-zinc-100'
  const subTone = variant === 'glass' ? 'text-zinc-700/70' : 'text-zinc-200/70'
  const badgeVariant = variant === 'glass' ? 'light' : 'dark'
  return (
    <Card
      variant={variant}
      className={[
        'p-4',
        variant === 'glass'
          ? 'bg-white/45 ring-1 ring-white/60 shadow-[0_14px_50px_rgba(17,24,39,0.10)] text-zinc-900'
          : '',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={['text-sm font-semibold', textTone].join(' ')}>{title}</p>
          {subtitle ? (
            <p className={['text-xs', subTone].join(' ')}>{subtitle}</p>
          ) : null}
        </div>
        <span
          className={[
            'h-2 w-2 rounded-full',
            variant === 'glass'
              ? 'bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]'
              : 'bg-emerald-400/90 shadow-[0_0_20px_rgba(52,211,153,0.55)]',
          ].join(' ')}
        />
      </div>

      <div className="mt-4 space-y-3">
        {items.map((it) => (
          <div
            key={it.id}
            className={[
              'rounded-2xl p-3',
              variant === 'glass'
                ? 'border border-white/30 bg-white/55 shadow-[0_10px_30px_rgba(17,24,39,0.08)]'
                : 'border border-white/10 bg-white/5',
            ].join(' ')}
          >
            <div className="flex items-center justify-between gap-3">
              <Badge variant={badgeVariant} tone={it.tone ?? 'cyan'}>
                {it.tag}
              </Badge>
              <span
                className={[
                  'text-[11px]',
                  variant === 'glass' ? 'text-zinc-700/60' : 'text-zinc-200/60',
                ].join(' ')}
              >
                {it.time}
              </span>
            </div>
            <p className={['mt-2 text-sm font-medium', textTone].join(' ')}>
              {it.title}
            </p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <p className={['text-xs', subTone].join(' ')}>{it.org}</p>
              <p className={['text-xs font-semibold', textTone].join(' ')}>
                {it.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className={[
          'mt-4 w-full rounded-xl px-3 py-2 text-sm font-medium',
          variant === 'glass'
            ? 'border border-white/30 bg-white/55 text-zinc-900 shadow-sm hover:bg-white/70'
            : 'border border-white/10 bg-white/5 text-zinc-100',
        ].join(' ')}
      >
        View All Tenders →
      </button>
    </Card>
  )
}

