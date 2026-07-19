import { useMemo } from 'react'
import {
  KeyRound,
  MessageSquare,
  Shield,
  UserPlus,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ActivityFeed, type ActivityFeedEntry } from '@/components/ui/ActivityFeed'
import type { TeamActivity, TeamActivityType } from '@/features/team/types'
import { formatDateTime } from '@/lib/format'

const typeMeta: Record<
  TeamActivityType,
  { icon: LucideIcon; className: string }
> = {
  joined: {
    icon: UserPlus,
    className: 'text-sky-600 dark:text-sky-400',
  },
  role_changed: {
    icon: Shield,
    className: 'text-amber-600 dark:text-amber-400',
  },
  permission_changed: {
    icon: KeyRound,
    className: 'text-rose-600 dark:text-rose-400',
  },
  project_update: {
    icon: Workflow,
    className: 'text-emerald-600 dark:text-emerald-400',
  },
  comment: {
    icon: MessageSquare,
    className: 'text-slate-600 dark:text-slate-300',
  },
}

type TeamActivityFeedProps = {
  items: TeamActivity[]
  title?: string
  description?: string
  showMemberName?: boolean
}

export function TeamActivityFeed({
  items,
  title = 'Activity',
  description = 'Recent team events',
  showMemberName = true,
}: TeamActivityFeedProps) {
  const entries = useMemo<ActivityFeedEntry[]>(
    () =>
      items.map((item) => {
        const meta = typeMeta[item.type]
        return {
          id: item.id,
          title: item.summary,
          detail: item.detail,
          time: formatDateTime(item.createdAt),
          icon: meta.icon,
          iconClassName: meta.className,
          meta: showMemberName ? item.memberName : undefined,
        }
      }),
    [items, showMemberName],
  )

  return (
    <ActivityFeed
      title={title}
      description={description}
      items={entries}
      variant="boxed"
    />
  )
}
