import { Search } from 'lucide-react'
import { FieldSelect } from '@/components/ui/Field'
import {
  ROLE_LABELS,
  STATUS_LABELS,
  TEAM_ROLES,
  TEAM_STATUSES,
  type TeamRole,
  type TeamStatus,
} from '@/features/team/types'
import { cn } from '@/lib/cn'

type TeamFiltersProps = {
  search: string
  role: TeamRole | 'all'
  status: TeamStatus | 'all'
  onSearchChange: (value: string) => void
  onRoleChange: (value: TeamRole | 'all') => void
  onStatusChange: (value: TeamStatus | 'all') => void
}

export function TeamFilters({
  search,
  role,
  status,
  onSearchChange,
  onRoleChange,
  onStatusChange,
}: TeamFiltersProps) {
  return (
    <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_11rem_11rem]">
      <label className="block space-y-1.5" htmlFor="team-search">
        <span className="text-sm font-medium text-[var(--color-ink)]">
          Search
        </span>
        <span className="relative block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
            aria-hidden
          />
          <input
            id="team-search"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search name, email, or title"
            className={cn(
              'h-10 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface-elevated)] py-2 pl-9 pr-3 text-sm',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
            )}
          />
        </span>
      </label>
      <FieldSelect
        label="Role"
        name="role"
        value={role}
        onChange={(event) =>
          onRoleChange(event.target.value as TeamRole | 'all')
        }
      >
        <option value="all">All roles</option>
        {TEAM_ROLES.map((item) => (
          <option key={item} value={item}>
            {ROLE_LABELS[item]}
          </option>
        ))}
      </FieldSelect>
      <FieldSelect
        label="Status"
        name="status"
        value={status}
        onChange={(event) =>
          onStatusChange(event.target.value as TeamStatus | 'all')
        }
      >
        <option value="all">All statuses</option>
        {TEAM_STATUSES.map((item) => (
          <option key={item} value={item}>
            {STATUS_LABELS[item]}
          </option>
        ))}
      </FieldSelect>
    </div>
  )
}
