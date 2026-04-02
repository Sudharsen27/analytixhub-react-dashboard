export function Badge({
  tone = 'neutral',
  variant = 'dark',
  className = '',
  children,
}) {
  const base =
    'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1'
  const tonesDark = {
    neutral: 'bg-white/8 text-zinc-100 ring-white/15',
    violet: 'bg-violet-500/20 text-violet-100 ring-violet-400/25',
    cyan: 'bg-cyan-500/15 text-cyan-100 ring-cyan-300/25',
    emerald: 'bg-emerald-500/15 text-emerald-50 ring-emerald-300/25',
    rose: 'bg-rose-500/15 text-rose-50 ring-rose-300/25',
  }
  const tonesLight = {
    neutral: 'bg-white/70 text-zinc-700 ring-black/10',
    violet: 'bg-violet-200/70 text-violet-700 ring-violet-300/60',
    cyan: 'bg-sky-200/70 text-sky-700 ring-sky-300/60',
    emerald: 'bg-emerald-200/70 text-emerald-700 ring-emerald-300/60',
    rose: 'bg-rose-200/70 text-rose-700 ring-rose-300/60',
  }
  const tones = variant === 'light' ? tonesLight : tonesDark

  return <span className={[base, tones[tone], className].join(' ')}>{children}</span>
}

