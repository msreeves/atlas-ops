import { Search } from 'lucide-react'
import { FieldSelect } from '@/components/ui/Field'
import { cn } from '@/lib/cn'
import {
  PRIORITY_LABELS,
  PROJECT_PRIORITIES,
  PROJECT_STATUSES,
  STATUS_LABELS,
  type ProjectPriority,
  type ProjectStatus,
} from '@/features/projects/types'

type ProjectFiltersProps = {
  search: string
  status: ProjectStatus | 'all'
  priority: ProjectPriority | 'all'
  showStatusFilter?: boolean
  onSearchChange: (value: string) => void
  onStatusChange: (value: ProjectStatus | 'all') => void
  onPriorityChange: (value: ProjectPriority | 'all') => void
}

export function ProjectFilters({
  search,
  status,
  priority,
  showStatusFilter = true,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
}: ProjectFiltersProps) {
  return (
    <div
      className={
        showStatusFilter
          ? 'grid gap-3 md:grid-cols-[minmax(0,1fr)_11rem_11rem]'
          : 'grid gap-3 md:grid-cols-[minmax(0,1fr)_11rem]'
      }
    >
      <label className="block space-y-1.5" htmlFor="project-search">
        <span className="text-sm font-medium text-[var(--color-ink)]">
          Search
        </span>
        <span className="relative block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
            aria-hidden
          />
          <input
            id="project-search"
            name="search"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search name, owner, or description"
            className={cn(
              'h-10 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface-elevated)] py-2 pl-9 pr-3 text-sm text-[var(--color-ink)]',
              'placeholder:text-[var(--color-ink-muted)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
            )}
          />
        </span>
      </label>
      {showStatusFilter ? (
        <FieldSelect
          label="Status"
          name="status"
          value={status}
          onChange={(event) =>
            onStatusChange(event.target.value as ProjectStatus | 'all')
          }
        >
          <option value="all">All statuses</option>
          {PROJECT_STATUSES.map((item) => (
            <option key={item} value={item}>
              {STATUS_LABELS[item]}
            </option>
          ))}
        </FieldSelect>
      ) : null}
      <FieldSelect
        label="Priority"
        name="priority"
        value={priority}
        onChange={(event) =>
          onPriorityChange(event.target.value as ProjectPriority | 'all')
        }
      >
        <option value="all">All priorities</option>
        {PROJECT_PRIORITIES.map((item) => (
          <option key={item} value={item}>
            {PRIORITY_LABELS[item]}
          </option>
        ))}
      </FieldSelect>
    </div>
  )
}
