import { Suspense, lazy } from 'react'
import { Card } from '@/components/ui/Card'
import type { ChartPoint, StatusBreakdownPoint } from '@/features/dashboard/types'

const DashboardCharts = lazy(() =>
  import('@/features/dashboard/components/DashboardCharts').then((m) => ({
    default: m.DashboardCharts,
  })),
)

type LazyDashboardChartsProps = {
  weeklyActivity: ChartPoint[]
  statusBreakdown: StatusBreakdownPoint[]
}

function ChartsFallback() {
  return (
    <div className="grid gap-4 lg:grid-cols-5" aria-busy="true" aria-label="Loading charts">
      <Card
        className="lg:col-span-3"
        status="loading"
        skeletonClassName="min-h-[18rem]"
      />
      <Card
        className="lg:col-span-2"
        status="loading"
        skeletonClassName="min-h-[18rem]"
      />
    </div>
  )
}

/** Defers Recharts until the dashboard charts section mounts. */
export function LazyDashboardCharts(props: LazyDashboardChartsProps) {
  return (
    <Suspense fallback={<ChartsFallback />}>
      <DashboardCharts {...props} />
    </Suspense>
  )
}
