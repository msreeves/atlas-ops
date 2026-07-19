export const ANALYTICS_RANGES = ['7d', '30d', '90d', 'custom'] as const
export const ANALYTICS_METRICS = ['all', 'runs', 'tokens', 'latency'] as const
export const ANALYTICS_PROJECTS = [
  'all',
  'support-bot',
  'summarizer',
  'rag-indexer',
] as const

export type AnalyticsRange = (typeof ANALYTICS_RANGES)[number]
export type AnalyticsMetricFilter = (typeof ANALYTICS_METRICS)[number]
export type AnalyticsProjectFilter = (typeof ANALYTICS_PROJECTS)[number]

export type AnalyticsFilters = {
  range: AnalyticsRange
  from: string
  to: string
  metric: AnalyticsMetricFilter
  project: AnalyticsProjectFilter
}

export type AnalyticsStat = {
  id: string
  label: string
  value: string
  change: string
  hint: string
}

export type AnalyticsPayload = {
  stats: AnalyticsStat[]
  runsOverTime: Array<{ label: string; value: number }>
  tokensByProject: Array<{ label: string; value: number }>
  latencyVsSuccess: Array<{
    label: string
    latency: number
    successRate: number
  }>
  errorBreakdown: Array<{ label: string; value: number }>
}

export const RANGE_LABELS: Record<AnalyticsRange, string> = {
  '7d': 'Last 7 days',
  '30d': 'Last 30 days',
  '90d': 'Last 90 days',
  custom: 'Custom range',
}

export const METRIC_LABELS: Record<AnalyticsMetricFilter, string> = {
  all: 'All metrics',
  runs: 'Runs',
  tokens: 'Tokens',
  latency: 'Latency',
}

export const PROJECT_FILTER_LABELS: Record<AnalyticsProjectFilter, string> = {
  all: 'All projects',
  'support-bot': 'Support chatbot',
  summarizer: 'Content summarizer',
  'rag-indexer': 'RAG indexer',
}
