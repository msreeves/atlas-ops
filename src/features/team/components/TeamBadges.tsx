import { cn } from '@/lib/cn'
import {
  ROLE_LABELS,
  STATUS_LABELS,
  type TeamRole,
  type TeamStatus,
} from '@/features/team/types'

const roleClasses: Record<TeamRole, string> = {
  admin: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
  manager: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
  contributor:
    'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
  viewer: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
}

const statusClasses: Record<TeamStatus, string> = {
  active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
  invited: 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300',
  disabled: 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300',
}

export function RoleBadge({
  role,
  className,
}: {
  role: TeamRole
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex rounded-md px-2 py-0.5 text-xs font-medium',
        roleClasses[role],
        className,
      )}
    >
      {ROLE_LABELS[role]}
    </span>
  )
}

export function MemberStatusBadge({
  status,
  className,
}: {
  status: TeamStatus
  className?: string
}) {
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
