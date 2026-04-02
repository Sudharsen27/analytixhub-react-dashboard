export function TogglePills({
  options,
  value,
  onChange,
  className = '',
  variant = 'dark',
  activeClassName = '',
  inactiveClassName = '',
}) {
  const container =
    variant === 'light'
      ? 'border-white/30 bg-white/55'
      : 'border border-white/10 bg-white/5'
  const activeTone =
    variant === 'light'
      ? 'bg-white text-zinc-900 shadow-sm'
      : 'bg-white/15 text-white'
  const inactiveTone =
    variant === 'light'
      ? 'text-zinc-700 hover:bg-white/60'
      : 'text-zinc-200/70 hover:bg-white/8'
  return (
    <div
      className={[
        'inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1',
        container,
        className,
      ].join(' ')}
      role="tablist"
      aria-label="toggle"
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange?.(opt.value)}
            className={[
              'whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-medium transition',
              active ? [activeTone, activeClassName].join(' ') : [inactiveTone, inactiveClassName].join(' '),
            ].join(' ')}
            role="tab"
            aria-selected={active}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

