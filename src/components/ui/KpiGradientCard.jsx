export function KpiGradientCard({
  title,
  value,
  icon: Icon,
  accent = 'violet',
  className = '',
}) {
  const accents = {
    violet: 'from-indigo-600/90 via-violet-600/80 to-fuchsia-500/75',
    rose: 'from-rose-500/85 via-pink-500/75 to-rose-400/65',
    cyan: 'from-sky-500/80 via-cyan-500/70 to-sky-400/60',
    emerald: 'from-emerald-500/80 via-emerald-400/70 to-lime-300/60',
  }

  return (
    <section
      className={[
        'relative overflow-hidden rounded-[18px] p-4 text-white',
        'shadow-[0_14px_45px_rgba(17,24,39,0.16)]',
        'ring-1 ring-white/35',
        `bg-gradient-to-br ${accents[accent] ?? accents.violet}`,
        className,
      ].join(' ')}
    >
      {/* compact highlight like the reference tile */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_18%,rgba(255,255,255,0.28),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08),transparent_55%)]" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-[13px] font-medium leading-tight text-white/90">
            {title}
          </p>
          <p className="text-[32px] font-semibold leading-none tracking-tight">
            {value}
          </p>
        </div>

        {Icon ? (
          <div className="rounded-xl bg-white/10 p-2 ring-1 ring-white/25">
            <Icon className="h-5 w-5 text-white/85" />
          </div>
        ) : null}
      </div>
    </section>
  )
}

