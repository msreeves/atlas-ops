import { useMemo } from 'react'
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react'
import { ActivityFeed, type ActivityFeedEntry } from '@/components/ui/ActivityFeed'
import type { ActivityItem } from '@/features/dashboard/types'

const typeStyles = {
  success: {
    icon: CheckCircle2,
    className: 'text-emerald-600 dark:text-emerald-400',
  },
  info: {
    icon: Info,
    className: 'text-sky-600 dark:text-sky-400',
  },
  warning: {
    icon: AlertTriangle,
    className: 'text-amber-600 dark:text-amber-400',
  },
} as const

type DashboardActivityFeedProps = {
  items: ActivityItem[]
}

export function DashboardActivityFeed({ items }: DashboardActivityFeedProps) {
  const entries = useMemo<ActivityFeedEntry[]>(
    () =>
      items.map((item) => {
        const style = typeStyles[item.type]
        return {
          id: item.id,
          title: item.title,
          detail: item.detail,
          time: item.time,
          icon: style.icon,
          iconClassName: style.className,
        }
      }),
    [items],
  )

  return (
    <ActivityFeed
      title="Recent activity"
      description="Latest events across your projects"
      items={entries}
      emptyMessage="No recent activity."
      variant="plain"
    />
  )
}
