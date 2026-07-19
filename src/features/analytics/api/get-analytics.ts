import type {
  AnalyticsFilters,
  AnalyticsPayload,
  AnalyticsProjectFilter,
} from '@/features/analytics/types'
import { formatCompactNumber } from '@/lib/format'
import { delay } from '@/lib/mock-api'

function toDateInput(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function resolveDateBounds(filters: AnalyticsFilters): {
  from: Date
  to: Date
  days: number
} {
  const to = filters.range === 'custom' && filters.to
    ? new Date(`${filters.to}T12:00:00`)
    : new Date()
  to.setHours(12, 0, 0, 0)

  let from: Date
  if (filters.range === 'custom' && filters.from) {
    from = new Date(`${filters.from}T12:00:00`)
  } else {
    const offset = filters.range === '7d' ? 6 : filters.range === '90d' ? 89 : 29
    from = new Date(to)
    from.setDate(to.getDate() - offset)
  }

  const days = Math.max(
    1,
    Math.round((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24)) + 1,
  )

  return { from, to, days }
}

function projectMultiplier(project: AnalyticsProjectFilter): number {
  switch (project) {
    case 'support-bot':
      return 1.15
    case 'summarizer':
      return 0.9
    case 'rag-indexer':
      return 1.05
    default:
      return 1
  }
}

function metricScale(metric: AnalyticsFilters['metric']): {
  runs: number
  tokens: number
  latency: number
} {
  switch (metric) {
    case 'runs':
      return { runs: 1.2, tokens: 0.75, latency: 0.9 }
    case 'tokens':
      return { runs: 0.8, tokens: 1.25, latency: 0.95 }
    case 'latency':
      return { runs: 0.85, tokens: 0.85, latency: 1.2 }
    default:
      return { runs: 1, tokens: 1, latency: 1 }
  }
}

export async function fetchAnalytics(
  filters: AnalyticsFilters,
): Promise<AnalyticsPayload> {
  await delay()

  const { from, days } = resolveDateBounds(filters)
  const p = projectMultiplier(filters.project)
  const m = metricScale(filters.metric)
  const step = days > 45 ? 7 : days > 14 ? 2 : 1
  const points = Math.ceil(days / step)

  const runsOverTime = Array.from({ length: points }, (_, index) => {
    const date = new Date(from)
    date.setDate(from.getDate() + index * step)
    const wave = Math.sin(index / 2.2) * 12 + Math.cos(index / 3.1) * 8
    const value = Math.max(
      8,
      Math.round((48 + wave + index * 1.4) * p * m.runs),
    )
    return {
      label: date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      }),
      value,
    }
  })

  const tokensByProject = [
    { label: 'Support bot', value: Math.round(420 * p * m.tokens) },
    { label: 'Summarizer', value: Math.round(310 * p * m.tokens) },
    { label: 'RAG indexer', value: Math.round(365 * p * m.tokens) },
    { label: 'Eval harness', value: Math.round(190 * p * m.tokens) },
  ]

  const latencyVsSuccess = runsOverTime.map((point, index) => ({
    label: point.label,
    latency: Math.round((920 - index * 4 + (index % 3) * 18) * m.latency),
    successRate: Math.min(
      99.5,
      Number((93 + Math.sin(index / 2.5) * 2.4 + index * 0.05).toFixed(1)),
    ),
  }))

  const errorBreakdown = [
    { label: 'Timeouts', value: Math.round(28 * p) },
    { label: 'Rate limits', value: Math.round(17 * p) },
    { label: 'Validation', value: Math.round(12 * p) },
    { label: 'Provider', value: Math.round(9 * p) },
  ]

  const totalRuns = runsOverTime.reduce((sum, item) => sum + item.value, 0)
  const avgLatency = Math.round(
    latencyVsSuccess.reduce((sum, item) => sum + item.latency, 0) /
      latencyVsSuccess.length,
  )
  const avgSuccess =
    latencyVsSuccess.reduce((sum, item) => sum + item.successRate, 0) /
    latencyVsSuccess.length
  const tokenTotal = tokensByProject.reduce((sum, item) => sum + item.value, 0)

  return {
    stats: [
      {
        id: 'runs',
        label: 'Total runs',
        value: formatCompactNumber(totalRuns),
        change: '+8.4%',
        hint: 'vs prior period',
      },
      {
        id: 'tokens',
        label: 'Tokens (k)',
        value: formatCompactNumber(tokenTotal),
        change: '+5.1%',
        hint: 'vs prior period',
      },
      {
        id: 'success',
        label: 'Success rate',
        value: `${avgSuccess.toFixed(1)}%`,
        change: '+1.1%',
        hint: 'vs prior period',
      },
      {
        id: 'latency',
        label: 'Avg latency',
        value: `${avgLatency}ms`,
        change: '-36ms',
        hint: 'faster vs prior',
      },
    ],
    runsOverTime,
    tokensByProject,
    latencyVsSuccess,
    errorBreakdown,
  }
}

export function defaultAnalyticsFilters(): AnalyticsFilters {
  const to = new Date()
  const from = new Date()
  from.setDate(to.getDate() - 29)
  return {
    range: '30d',
    from: toDateInput(from),
    to: toDateInput(to),
    metric: 'all',
    project: 'all',
  }
}
