import { Suspense, lazy } from 'react'
import { Card } from '@/components/ui/Card'
import type { AnalyticsPayload } from '@/features/analytics/types'

const AnalyticsCharts = lazy(() =>
  import('@/features/analytics/components/AnalyticsCharts').then((m) => ({
    default: m.AnalyticsCharts,
  })),
)

type LazyAnalyticsChartsProps = {
  data: AnalyticsPayload
}

function ChartsFallback() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading charts">
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3" status="loading" skeletonClassName="min-h-[18rem]" />
        <Card className="lg:col-span-2" status="loading" skeletonClassName="min-h-[18rem]" />
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3" status="loading" skeletonClassName="min-h-[18rem]" />
        <Card className="lg:col-span-2" status="loading" skeletonClassName="min-h-[18rem]" />
      </div>
    </div>
  )
}

/** Defers Recharts until analytics charts mount. */
export function LazyAnalyticsCharts({ data }: LazyAnalyticsChartsProps) {
  return (
    <Suspense fallback={<ChartsFallback />}>
      <AnalyticsCharts data={data} />
    </Suspense>
  )
}
