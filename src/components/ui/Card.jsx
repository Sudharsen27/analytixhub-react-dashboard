export function Card({
  variant = 'default',
  className = '',
  children,
  ...props
}) {
  const base = 'rounded-2xl'
  const variants = {
    default: 'border border-white/10 bg-white/5',
    glass: 'glass',
    neon: 'border border-white/10 bg-white/5 glow-neon',
    solid: 'bg-zinc-950/60 border border-white/10',
  }

  return (
    <section className={[base, variants[variant], className].join(' ')} {...props}>
      {children}
    </section>
  )
}

