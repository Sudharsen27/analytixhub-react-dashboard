import { Search } from 'lucide-react'

export function Input({
  icon = true,
  className = '',
  variant = 'dark',
  ...props
}) {
  const iconTone = variant === 'light' ? 'text-zinc-400' : 'text-zinc-300/70'
  const inputTone =
    variant === 'light'
      ? 'border-black/10 bg-white/60 text-zinc-900 placeholder:text-zinc-400 focus:ring-indigo-400/35'
      : 'border-white/10 bg-white/5 text-zinc-100 placeholder:text-zinc-300/50 focus:ring-violet-400/40'

  return (
    <label className={['relative block', className].join(' ')}>
      {icon ? (
        <Search
          className={[
            'pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2',
            iconTone,
          ].join(' ')}
        />
      ) : null}
      <input
        {...props}
        className={[
          'w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2',
          inputTone,
          icon ? 'pl-9' : '',
        ].join(' ')}
      />
    </label>
  )
}

