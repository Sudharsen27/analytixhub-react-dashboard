import { Bell, Menu, Moon, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Pill({ active, children }) {
  return (
    <span
      className={[
        'rounded-full px-4 py-2 text-sm font-medium transition',
        active
          ? 'bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white shadow-[0_10px_30px_rgba(79,70,229,0.25)]'
          : 'text-zinc-700 hover:bg-black/5',
      ].join(' ')}
    >
      {children}
    </span>
  )
}

export function LightNavbar() {
  const [open, setOpen] = useState(false)
  const tabs = ['Dashboard', 'Tenders', 'Projects', 'Analytics', 'Companies']

  return (
    <header className="sticky top-0 z-20 -mx-4 mb-4 px-4">
      <div className="rounded-2xl border border-white/60 bg-white/55 px-4 py-3 shadow-[0_14px_50px_rgba(17,24,39,0.10)] backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xl font-semibold tracking-tight">
            <span className="text-indigo-700">Analytixhub</span>
            <span className="text-fuchsia-500">.ai</span>
          </div>

          {/* center pills (desktop-first, scroll on small) */}
          <nav className="hidden items-center gap-2 rounded-full border border-black/5 bg-white/55 p-1 md:flex">
            <Pill>Dashboard</Pill>
            <Pill active>Tenders</Pill>
            <Pill>Projects</Pill>
            <Pill>Analytics</Pill>
            <Pill>Companies</Pill>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 md:flex">
              <span className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/60 px-3 py-2 text-sm font-medium text-zinc-800">
                <Bell className="h-4 w-4 text-indigo-600" />
                12 New Updates
              </span>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-xl border border-black/5 bg-gradient-to-br from-indigo-600 to-fuchsia-500 text-white shadow-[0_12px_28px_rgba(79,70,229,0.25)]"
                aria-label="Sparkles"
              >
                <Sparkles className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* mobile menu button */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-black/5 bg-white/60 text-zinc-800 hover:bg-white/75 md:hidden"
              aria-label="Open navigation menu"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {/* theme switch */}
            <Link
              to="/dark"
              className="grid h-10 w-10 place-items-center rounded-xl border border-black/5 bg-white/60 text-zinc-800 hover:bg-white/75"
              aria-label="Switch to dark dashboard"
            >
              <Moon className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* mobile dropdown menu */}
        {open ? (
          <div className="mt-3 md:hidden">
            <div className="rounded-2xl border border-black/5 bg-white/70 p-2 shadow-sm">
              <div className="grid grid-cols-2 gap-2">
                {tabs.map((x) => (
                  <button
                    key={x}
                    type="button"
                    onClick={() => setOpen(false)}
                    className="text-left"
                  >
                    <Pill active={x === 'Tenders'}>{x}</Pill>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  )
}

