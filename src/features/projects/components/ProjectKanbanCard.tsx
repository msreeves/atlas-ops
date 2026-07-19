import { GripVertical } from 'lucide-react'
import { Link } from 'react-router-dom'
import { KanbanCardShell } from '@/components/kanban'
import { PriorityBadge } from '@/features/projects/components/ProjectBadges'
import {
  formatProjectDueDate,
  isProjectOverdue,
} from '@/features/projects/lib/dates'
import type { Project } from '@/features/projects/types'
import { cn } from '@/lib/cn'

type ProjectKanbanCardProps = {
  project: Project
  overlay?: boolean
}

function CardBody({
  project,
  overlay,
}: {
  project: Project
  overlay: boolean
}) {
  const overdue = isProjectOverdue(project)

  return (
    <div className="py-3 pr-3">
      {overlay ? (
        <p className="text-sm font-medium text-[var(--color-ink)]">
          {project.name}
        </p>
      ) : (
        <Link
          to={`/projects/${project.id}`}
          className="text-sm font-medium text-[var(--color-ink)] hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          {project.name}
        </Link>
      )}
      <p className="mt-1 line-clamp-2 text-xs text-[var(--color-ink-muted)]">
        {project.description}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <PriorityBadge priority={project.priority} />
        <span
          className={cn(
            'text-xs tabular-nums',
            overdue
              ? 'font-medium text-rose-600 dark:text-rose-400'
              : 'text-[var(--color-ink-muted)]',
          )}
        >
          {formatProjectDueDate(project.dueDate)}
          {overdue ? ' · overdue' : ''}
        </span>
      </div>
      <p className="mt-2 text-xs text-[var(--color-ink-muted)]">{project.owner}</p>
    </div>
  )
}

export function ProjectKanbanCard({
  project,
  overlay = false,
}: ProjectKanbanCardProps) {
  if (overlay) {
    return (
      <div className="flex items-start gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] shadow-lg">
        <div
          className="mt-2 ml-1 flex h-9 w-9 shrink-0 items-center justify-center text-[var(--color-ink-muted)]"
          aria-hidden
        >
          <GripVertical className="h-4 w-4" />
        </div>
        <CardBody project={project} overlay />
      </div>
    )
  }

  return (
    <KanbanCardShell item={project} dragLabel={`Drag ${project.name}`}>
      <CardBody project={project} overlay={false} />
    </KanbanCardShell>
  )
}
