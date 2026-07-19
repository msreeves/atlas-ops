import { cn } from '@/lib/cn'
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  type ProjectPriority,
  type ProjectStatus,
} from '@/features/projects/types'

const statusClasses: Record<ProjectStatus, string> = {
  planned: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
  paused: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
  completed: 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300',
  archived: 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300',
}

const priorityClasses: Record<ProjectPriority, string> = {
  low: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  medium: 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300',
  high: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300',
  critical: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
}

type BadgeProps = {
  className?: string
}

export function ProjectStatusBadge({
  status,
  className,
}: BadgeProps & { status: ProjectStatus }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-md px-2 py-0.5 text-xs font-medium',
        statusClasses[status],
        className,
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  )
}

export function PriorityBadge({
  priority,
  className,
}: BadgeProps & { priority: ProjectPriority }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-md px-2 py-0.5 text-xs font-medium',
        priorityClasses[priority],
        className,
      )}
    >
      {PRIORITY_LABELS[priority]}
    </span>
  )
}
