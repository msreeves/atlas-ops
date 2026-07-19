import { StatCard } from '@/components/ui/StatCard'
import type { AnalyticsStat } from '@/features/analytics/types'

type AnalyticsStatsProps = {
  stats: AnalyticsStat[]
}

export function AnalyticsStats({ stats }: AnalyticsStatsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.id}
          label={stat.label}
          value={stat.value}
          change={stat.change}
          hint={stat.hint}
        />
      ))}
    </div>
  )
}
