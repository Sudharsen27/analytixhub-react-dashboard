import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  Activity,
  BarChart3,
  CircleUserRound,
  Menu,
  MapPinned,
  Sun,
  Radio,
  TrendingUp,
} from 'lucide-react'
import { DarkTenderSidebar } from '../../components/DarkTenderSidebar.jsx'
import { DarkLiveTenderFeed } from '../../components/DarkLiveTenderFeed.jsx'
import { DarkTerritorialMap } from '../../components/DarkTerritorialMap.jsx'
import { Badge } from '../../components/ui/Badge.jsx'
import { Card } from '../../components/ui/Card.jsx'
import { KpiGradientCard } from '../../components/ui/KpiGradientCard.jsx'
import { Link, useSearchParams } from 'react-router-dom'
import { tenders } from '../../data/tenders.js'
import { fetchKpis } from '../../api/kpis.js'

function NeonTopBar() {
  const [open, setOpen] = useState(false)
  const tabs = ['Dashboard', 'Tenders', 'Projects', 'Analytics', 'Companies']

  return (
    <Card
      variant="solid"
      className="bg-grid relative overflow-hidden px-4 py-3"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.16),transparent_40%),radial-gradient(circle_at_75%_20%,rgba(168,85,247,0.16),transparent_40%),radial-gradient(circle_at_50%_90%,rgba(16,185,129,0.10),transparent_45%)]" />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-lg font-semibold tracking-tight text-cyan-200">
            Analytixhub.ai
          </span>
          <Badge tone="cyan" className="hidden sm:inline-flex">
            SYS
          </Badge>
          <Badge tone="emerald" className="hidden sm:inline-flex">
            <span className="inline-flex items-center gap-1">
              <Radio className="h-3.5 w-3.5" />
              LIVE DATA FEED
            </span>
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          {/* Desktop tabs */}
          <div className="hidden items-center gap-2 md:flex">
            {tabs.map((x) => (
              <span
                key={x}
                className={[
                  'rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wide ring-1',
                  x === 'Tenders'
                    ? 'bg-cyan-500/15 text-cyan-100 ring-cyan-300/25'
                    : 'bg-white/5 text-zinc-200/70 ring-white/10',
                ].join(' ')}
              >
                {x.toUpperCase()}
              </span>
            ))}
          </div>

          {/* Mobile menu */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-100/80 md:hidden"
            aria-label="Open navigation menu"
            aria-expanded={open}
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            to="/light"
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-100/80 hover:bg-white/8"
            aria-label="Switch to light dashboard"
          >
            <Sun className="h-5 w-5" />
          </Link>

          <div className="rounded-full border border-white/10 bg-white/5 p-2">
            <CircleUserRound className="h-5 w-5 text-zinc-200/80" />
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open ? (
        <div className="relative mt-3 md:hidden">
          <div className="rounded-2xl border border-white/10 bg-zinc-950/55 p-2 backdrop-blur">
            <div className="grid grid-cols-2 gap-2">
              {tabs.map((x) => (
                <button
                  key={x}
                  type="button"
                  onClick={() => setOpen(false)}
                  className={[
                    'rounded-xl px-3 py-2 text-[11px] font-semibold tracking-wide ring-1',
                    x === 'Tenders'
                      ? 'bg-cyan-500/15 text-cyan-100 ring-cyan-300/25'
                      : 'bg-white/5 text-zinc-200/70 ring-white/10',
                  ].join(' ')}
                >
                  {x.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </Card>
  )
}

export function DarkDashboard() {
  const [searchParams, setSearchParams] = useSearchParams()
  const status = searchParams.get('status') ?? 'active'
  const filtered = tenders.filter((t) => t.status === status)
  const feedItems = (() => {
    const primary = filtered
    const fallback = tenders.filter((t) => t.status !== status)
    return [...primary, ...fallback].slice(0, 6)
  })()

  const [kpis, setKpis] = useState(null)
  useEffect(() => {
    let cancelled = false
    fetchKpis()
      .then((data) => {
        if (!cancelled) setKpis(data)
      })
      .catch(() => {
        // keep UI working with fallback numbers
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-zinc-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(34,211,238,0.12),transparent_40%),radial-gradient(circle_at_70%_20%,rgba(168,85,247,0.12),transparent_45%),radial-gradient(circle_at_55%_80%,rgba(244,63,94,0.08),transparent_40%)]" />
        <div className="absolute inset-0 opacity-60 bg-grid" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-4"
      >
        <NeonTopBar />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_1fr_340px]">
          <aside className="order-2 lg:order-1">
            <DarkTenderSidebar
              status={status}
              onStatusChange={(next) => {
                const sp = new URLSearchParams(searchParams)
                sp.set('status', next)
                setSearchParams(sp, { replace: true })
              }}
            />
          </aside>

          <section className="order-1 space-y-4 lg:order-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
              <KpiGradientCard
                accent="cyan"
                title="Active Tenders"
                value={kpis?.activeTenders?.display ?? '2,549'}
                icon={TrendingUp}
                className="ring-white/20"
              />
              <KpiGradientCard
                accent="violet"
                title="Tender Owners"
                value={kpis?.tenderOwners?.display ?? '449'}
                icon={Activity}
                className="ring-white/20"
              />
              <KpiGradientCard
                accent="rose"
                title="Total Value"
                value={
                  kpis?.totalValue?.compact
                    ? `₹${kpis.totalValue.compact}`
                    : '₹295,647 CR'
                }
                icon={BarChart3}
                className="ring-white/20"
              />
              <KpiGradientCard
                accent="emerald"
                title="Active Value"
                value={
                  kpis?.activeValue?.compact
                    ? `₹${kpis.activeValue.compact}`
                    : '₹241,334 CR'
                }
                icon={MapPinned}
                className="ring-white/20"
              />
            </div>

            <DarkTerritorialMap />
          </section>

          <aside className="order-3 space-y-4">
            <DarkLiveTenderFeed
              items={feedItems.map((t) => ({
                ...t,
                // Match reference tags
                tag:
                  t.status === 'pre'
                    ? 'NEW'
                    : t.status === 'awarded'
                      ? 'BID'
                      : t.status === 'closed'
                        ? 'UPD'
                        : 'NEW',
              }))}
            />
          </aside>
        </div>
      </motion.section>
    </div>
  )
}

