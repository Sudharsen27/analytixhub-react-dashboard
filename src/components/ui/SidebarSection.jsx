import { ChevronDown } from 'lucide-react'

export function SidebarSection({
  title,
  collapsed = false,
  right,
  children,
  className = '',
  variant = 'dark',
}) {
  const titleTone =
    variant === 'light'
      ? 'text-[11px] font-semibold tracking-wider text-zinc-500'
      : 'text-[11px] font-semibold tracking-wider text-zinc-200/80'
  const chevronTone =
    variant === 'light' ? 'text-zinc-400/80' : 'text-zinc-300/60'

  return (
    <div className={['space-y-2', className].join(' ')}>
      <div className="flex items-center justify-between">
        <p className={titleTone}>{title}</p>
        {right ?? (
          <ChevronDown
            className={[
              'h-4 w-4 transition',
              chevronTone,
              collapsed ? '-rotate-90' : '',
            ].join(' ')}
          />
        )}
      </div>
      {children}
    </div>
  )
}

