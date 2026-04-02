import { motion } from 'framer-motion'
import { LayoutDashboard, Moon, Sun } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navLinkBase =
  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70'

export function TopNav({ theme = 'dark' }) {
  const headerTone =
    theme === 'light'
      ? 'border-b border-black/10 bg-white/55 backdrop-blur'
      : 'border-b border-white/10 bg-zinc-950/70 backdrop-blur'
  const brandTone = theme === 'light' ? 'text-indigo-600' : 'text-violet-300'
  const inactiveTone =
    theme === 'light'
      ? 'text-zinc-700 hover:bg-black/5'
      : 'text-zinc-200 hover:bg-white/5'

  return (
    <header className={['sticky top-0 z-30', headerTone].join(' ')}>
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <LayoutDashboard className={['h-5 w-5', brandTone].join(' ')} />
          <span className="text-sm font-semibold tracking-wide">
            Analytixhub.ai
          </span>
        </div>

        <motion.nav
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="flex items-center gap-2"
        >
          <NavLink
            to="/dark"
            className={({ isActive }) =>
              [
                navLinkBase,
                isActive
                  ? 'bg-violet-500/20 text-violet-100 ring-1 ring-violet-400/30'
                  : inactiveTone,
              ].join(' ')
            }
          >
            <Moon className="h-4 w-4" />
            Dark Dashboard
          </NavLink>

          <NavLink
            to="/light"
            className={({ isActive }) =>
              [
                navLinkBase,
                isActive
                  ? theme === 'light'
                    ? 'bg-indigo-600/10 text-indigo-700 ring-1 ring-indigo-300/50'
                    : 'bg-emerald-500/15 text-emerald-50 ring-1 ring-emerald-300/30'
                  : inactiveTone,
              ].join(' ')
            }
          >
            <Sun className="h-4 w-4" />
            Light Dashboard
          </NavLink>
        </motion.nav>
      </div>
    </header>
  )
}

