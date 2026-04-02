import { motion } from 'framer-motion'
import { Activity, BarChart3, MapPinned, TrendingUp } from 'lucide-react'
import { GeographicDistribution } from '../../components/GeographicDistribution.jsx'
import { LightNavbar } from '../../components/LightNavbar.jsx'
import { RecentActivity } from '../../components/RecentActivity.jsx'
import { TenderSidebar } from '../../components/TenderSidebar.jsx'
import { KpiGradientCard } from '../../components/ui/KpiGradientCard.jsx'
import { useSearchParams } from 'react-router-dom'
import { tenders } from '../../data/tenders.js'
import { useEffect, useState } from 'react'
import { fetchKpis } from '../../api/kpis.js'

export function LightDashboard() {
  const [searchParams, setSearchParams] = useSearchParams()
  const status = searchParams.get('status') ?? 'active'
  const filtered = tenders.filter((t) => t.status === status)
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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.25),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(59,130,246,0.22),transparent_45%),radial-gradient(circle_at_50%_85%,rgba(16,185,129,0.18),transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.55),rgba(255,255,255,0.22))]" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-4 text-zinc-900"
      >
        <LightNavbar />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_1fr_340px]">
          <aside className="order-2 lg:order-1">
            <TenderSidebar
              variant="glass"
              status={status}
              onStatusChange={(next) => {
                const sp = new URLSearchParams(searchParams)
                sp.set('status', next)
                setSearchParams(sp, { replace: true })
              }}
              quickNewCount={Math.max(12, filtered.length * 7)}
            />
          </aside>

          <section className="order-1 space-y-4 lg:order-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
              <KpiGradientCard
                accent="violet"
                title="Active Tenders"
                value={kpis?.activeTenders?.display ?? '2,549'}
                icon={TrendingUp}
              />
              <KpiGradientCard
                accent="rose"
                title="Tender Owners"
                value={kpis?.tenderOwners?.display ?? '449'}
                icon={Activity}
              />
              <KpiGradientCard
                accent="cyan"
                title="Total Value"
                value={
                  kpis?.totalValue?.compact
                    ? `₹${kpis.totalValue.compact}`
                    : '₹295,647 CR'
                }
                icon={BarChart3}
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
              />
            </div>

            <GeographicDistribution />
          </section>

          <aside className="order-3">
            <RecentActivity items={filtered.slice(0, 5)} />
          </aside>
        </div>
      </motion.section>
    </div>
  )
}

