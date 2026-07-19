import type { AnalyticsPayload } from '@/features/analytics/types'
import {
  AreaTrendChart,
  BarSeriesChart,
  LineTrendChart,
} from '@/components/charts'

type AnalyticsChartsProps = {
  data: AnalyticsPayload
}

export function AnalyticsCharts({ data }: AnalyticsChartsProps) {
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-5">
        <AreaTrendChart
          className="lg:col-span-3"
          title="Runs over time"
          description="Completed job volume for the selected range"
          data={data.runsOverTime}
          seriesName="Runs"
          ariaLabel="Runs over time area chart"
          gradientId="analyticsRunsFill"
        />
        <BarSeriesChart
          className="lg:col-span-2"
          title="Tokens by project"
          description="Relative token usage (thousands)"
          data={data.tokensByProject}
          seriesName="Tokens (k)"
          ariaLabel="Tokens by project bar chart"
          color="alt"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <LineTrendChart
          className="lg:col-span-3"
          title="Latency vs success"
          description="Average latency (ms) and success rate (%)"
          data={data.latencyVsSuccess}
          series={[
            { key: 'latency', name: 'Latency (ms)', color: 'brand' },
            { key: 'successRate', name: 'Success %', color: 'alt' },
          ]}
          ariaLabel="Latency versus success rate line chart"
        />
        <BarSeriesChart
          className="lg:col-span-2"
          title="Error breakdown"
          description="Primary failure categories in range"
          data={data.errorBreakdown}
          seriesName="Errors"
          ariaLabel="Error breakdown bar chart"
        />
      </div>
    </>
  )
}
