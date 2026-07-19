import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { AnalyticsFiltersBar } from '@/features/analytics/components/AnalyticsFiltersBar'
import { AnalyticsStats } from '@/features/analytics/components/AnalyticsStats'
import { LazyAnalyticsCharts } from '@/features/analytics/components/LazyAnalyticsCharts'
import { defaultAnalyticsFilters } from '@/features/analytics/api/get-analytics'
import { useAnalytics } from '@/features/analytics/hooks/use-analytics'
import type {
  AnalyticsFilters,
  AnalyticsMetricFilter,
  AnalyticsProjectFilter,
  AnalyticsRange,
} from '@/features/analytics/types'
import { patchSearchParams } from '@/lib/search-params'

const RANGES = ['7d', '30d', '90d', 'custom'] as const
const METRICS = ['all', 'runs', 'tokens', 'latency'] as const
const PROJECTS = ['all', 'support-bot', 'summarizer', 'rag-indexer'] as const

function parseLiteral<T extends string>(
  value: string | null,
  allowed: readonly T[],
  fallback: T,
): T {
  if (value && (allowed as readonly string[]).includes(value)) {
    return value as T
  }
  return fallback
}

export function AnalyticsPage() {
  const defaults = useMemo(() => defaultAnalyticsFilters(), [])
  const [searchParams, setSearchParams] = useSearchParams()

  const filters: AnalyticsFilters = useMemo(
    () => ({
      range: parseLiteral(searchParams.get('range'), RANGES, '30d') as AnalyticsRange,
      from: searchParams.get('from') ?? defaults.from,
      to: searchParams.get('to') ?? defaults.to,
      metric: parseLiteral(
        searchParams.get('metric'),
        METRICS,
        'all',
      ) as AnalyticsMetricFilter,
      project: parseLiteral(
        searchParams.get('project'),
        PROJECTS,
        'all',
      ) as AnalyticsProjectFilter,
    }),
    [searchParams, defaults],
  )

  const analyticsQuery = useAnalytics(filters)

  const updateFilters = (next: AnalyticsFilters) => {
    setSearchParams((current) =>
      patchSearchParams(current, {
        range: next.range,
        metric: next.metric,
        project: next.project,
        from: next.range === 'custom' ? next.from : null,
        to: next.range === 'custom' ? next.to : null,
      }),
    )
  }

  return (
    <div className="apd-page">
      <div>
        <p className="text-lg font-semibold text-[var(--color-ink)]">
          Analytics
        </p>
        <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
          Explore runs, tokens, latency, and reliability across date ranges.
        </p>
      </div>

      <Card hover>
        <AnalyticsFiltersBar value={filters} onChange={updateFilters} />
      </Card>

      {analyticsQuery.isLoading ? (
        <Card status="loading" skeletonClassName="min-h-[28rem]" />
      ) : analyticsQuery.isError || !analyticsQuery.data ? (
        <Card
          status="error"
          errorTitle="Couldn’t load analytics"
          errorDescription="The mock analytics API failed. Try again."
          onRetry={() => void analyticsQuery.refetch()}
        />
      ) : (
        <>
          <AnalyticsStats stats={analyticsQuery.data.stats} />
          <LazyAnalyticsCharts data={analyticsQuery.data} />
        </>
      )}
    </div>
  )
}
