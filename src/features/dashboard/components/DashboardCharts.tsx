import { AreaTrendChart, BarSeriesChart } from '@/components/charts'
import type { ChartPoint, StatusBreakdownPoint } from '@/features/dashboard/types'

type DashboardChartsProps = {
  weeklyActivity: ChartPoint[]
  statusBreakdown: StatusBreakdownPoint[]
}

export function DashboardCharts({
  weeklyActivity,
  statusBreakdown,
}: DashboardChartsProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <AreaTrendChart
        className="lg:col-span-3"
        title="Weekly runs"
        description="Completed job runs over the last 7 days"
        data={weeklyActivity.map((point) => ({
          label: point.label,
          value: point.value,
        }))}
        seriesName="Runs"
        ariaLabel="Weekly runs area chart"
        heightClassName="h-56"
        gradientId="dashboardRunsFill"
      />
      <BarSeriesChart
        className="lg:col-span-2"
        title="Project status"
        description="Current distribution across the workspace"
        data={statusBreakdown.map((point) => ({
          label: point.name,
          value: point.value,
        }))}
        seriesName="Projects"
        ariaLabel="Project status bar chart"
        heightClassName="h-56"
      />
    </div>
  )
}
