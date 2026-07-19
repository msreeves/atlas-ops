import { LayoutGrid, List } from 'lucide-react'
import { cn } from '@/lib/cn'

export type ProjectsViewMode = 'list' | 'board'

type ProjectsViewToggleProps = {
  value: ProjectsViewMode
  onChange: (value: ProjectsViewMode) => void
}

export function ProjectsViewToggle({
  value,
  onChange,
}: ProjectsViewToggleProps) {
  return (
    <div
      className="inline-flex rounded-md border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-0.5"
      role="group"
      aria-label="Projects view"
    >
      <button
        type="button"
        className={cn(
          'inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-sm font-medium transition-colors',
          value === 'list'
            ? 'bg-brand-600 text-white'
            : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]',
        )}
        aria-pressed={value === 'list'}
        onClick={() => onChange('list')}
      >
        <List className="h-4 w-4" aria-hidden />
        List
      </button>
      <button
        type="button"
        className={cn(
          'inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-sm font-medium transition-colors',
          value === 'board'
            ? 'bg-brand-600 text-white'
            : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]',
        )}
        aria-pressed={value === 'board'}
        onClick={() => onChange('board')}
      >
        <LayoutGrid className="h-4 w-4" aria-hidden />
        Board
      </button>
    </div>
  )
}
