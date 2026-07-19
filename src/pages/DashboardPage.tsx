import { DashboardActivityFeed } from '@/features/dashboard/components/DashboardActivityFeed'
import { LazyDashboardCharts } from '@/features/dashboard/components/LazyDashboardCharts'
import { KpiCard } from '@/features/dashboard/components/KpiCard'
import { QuickActions } from '@/features/dashboard/components/QuickActions'
import { useDashboard } from '@/features/dashboard/hooks/use-dashboard'
import { Card, CardGrid } from '@/components/ui/Card'

export function DashboardPage() {
  const { data, isLoading, isError, refetch } = useDashboard()

  if (isLoading) {
    return <DashboardSkeleton />
  }

  if (isError || !data) {
    return (
      <div className="mx-auto w-full max-w-lg">
        <Card
          status="error"
          errorTitle="Couldn’t load dashboard"
          errorDescription="Something went wrong while fetching overview data."
          onRetry={() => void refetch()}
          animate
        />
      </div>
    )
  }

  return (
    <div className="apd-page">
      <CardGrid
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Key metrics"
      >
        {data.kpis.map((metric) => (
          <KpiCard key={metric.id} metric={metric} />
        ))}
      </CardGrid>

      <LazyDashboardCharts
        weeklyActivity={data.weeklyActivity}
        statusBreakdown={data.statusBreakdown}
      />

      <section
        className="grid gap-4 lg:grid-cols-5"
        aria-label="Activity and actions"
      >
        <div className="lg:col-span-3">
          <DashboardActivityFeed items={data.activity} />
        </div>
        <div className="lg:col-span-2">
          <QuickActions actions={data.quickActions} />
        </div>
      </section>
    </div>
  )
}

function DashboardSkeleton() {
  return (
    <div
      className="apd-page"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card
            key={i}
            status="loading"
            skeletonClassName="min-h-[7rem]"
            aria-label={`Loading metric ${i + 1}`}
          />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <Card
          className="lg:col-span-3"
          status="loading"
          skeletonClassName="min-h-[18rem]"
          aria-label="Loading weekly runs chart"
        />
        <Card
          className="lg:col-span-2"
          status="loading"
          skeletonClassName="min-h-[18rem]"
          aria-label="Loading status chart"
        />
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <Card
          className="lg:col-span-3"
          status="loading"
          skeletonClassName="min-h-[20rem]"
          aria-label="Loading activity feed"
        />
        <Card
          className="lg:col-span-2"
          status="loading"
          skeletonClassName="min-h-[20rem]"
          aria-label="Loading quick actions"
        />
      </div>
    </div>
  )
}
