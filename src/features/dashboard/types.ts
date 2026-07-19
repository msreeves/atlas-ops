export type KpiTrend = 'up' | 'down' | 'neutral'

export type KpiMetric = {
  id: string
  label: string
  value: string
  change: string
  trend: KpiTrend
  hint: string
}

export type ChartPoint = {
  label: string
  value: number
}

export type StatusBreakdownPoint = {
  name: string
  value: number
}

export type ActivityItem = {
  id: string
  title: string
  detail: string
  time: string
  type: 'success' | 'info' | 'warning'
}

export type QuickAction = {
  id: string
  label: string
  description: string
  to: string
}

export type DashboardData = {
  kpis: KpiMetric[]
  weeklyActivity: ChartPoint[]
  statusBreakdown: StatusBreakdownPoint[]
  activity: ActivityItem[]
  quickActions: QuickAction[]
}
