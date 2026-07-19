import type { LucideIcon } from 'lucide-react'
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import { StatCard } from '@/components/ui/StatCard'
import type { KpiMetric, KpiTrend } from '@/features/dashboard/types'

const trendIcon: Record<KpiTrend, LucideIcon> = {
  up: ArrowUpRight,
  down: ArrowDownRight,
  neutral: Minus,
}

const trendClass: Record<KpiTrend, string> = {
  up: 'text-emerald-600 dark:text-emerald-400',
  down: 'text-sky-600 dark:text-sky-400',
  neutral: 'text-[var(--color-ink-muted)]',
}

type KpiCardProps = {
  metric: KpiMetric
}

export function KpiCard({ metric }: KpiCardProps) {
  const Icon = trendIcon[metric.trend]

  return (
    <StatCard
      label={metric.label}
      value={metric.value}
      change={metric.change}
      hint={metric.hint}
      changeClassName={trendClass[metric.trend]}
      changeIcon={<Icon className="h-3.5 w-3.5" aria-hidden />}
      aria-label={`${metric.label}: ${metric.value}, ${metric.change} ${metric.hint}`}
    />
  )
}
