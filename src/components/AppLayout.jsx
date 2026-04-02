import { Outlet, useLocation } from 'react-router-dom'

export function AppLayout() {
  const { pathname } = useLocation()
  const theme = pathname.startsWith('/light') ? 'light' : 'dark'

  return (
    <div
      className={[
        'min-h-dvh',
        theme === 'light'
          ? 'bg-slate-50 text-zinc-900'
          : 'bg-zinc-950 text-zinc-100',
      ].join(' ')}
    >
      <main className="mx-auto w-full max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}

