import { Link } from 'react-router-dom'
import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { IconButton } from '@/components/ui/IconButton'
import {
  PriorityBadge,
  ProjectStatusBadge,
} from '@/features/projects/components/ProjectBadges'
import { isProjectOverdue } from '@/features/projects/lib/dates'
import type { Project } from '@/features/projects/types'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/cn'

type ProjectListProps = {
  projects: Project[]
  onEdit: (project: Project) => void
  onDelete: (project: Project) => void
}

export function ProjectList({ projects, onEdit, onDelete }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <Card animate>
        <p className="text-sm font-medium text-[var(--color-ink)]">
          No projects match your filters
        </p>
        <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
          Try clearing search or widening status and priority filters.
        </p>
      </Card>
    )
  }

  return (
    <Card padding="none" className="overflow-hidden" animate>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-[var(--color-border)] bg-[var(--color-surface)] text-xs uppercase tracking-wide text-[var(--color-ink-muted)]">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">
                Project
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Status
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Priority
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Due
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Owner
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {projects.map((project) => {
              const overdue = isProjectOverdue(project)
              return (
                <tr
                  key={project.id}
                  className="hover:bg-[var(--color-surface)]/80"
                >
                  <td className="px-4 py-3 align-top">
                    <Link
                      to={`/projects/${project.id}`}
                      className="font-medium text-[var(--color-ink)] hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                    >
                      {project.name}
                    </Link>
                    <p className="mt-1 line-clamp-2 max-w-md text-xs text-[var(--color-ink-muted)]">
                      {project.description}
                    </p>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <ProjectStatusBadge status={project.status} />
                  </td>
                  <td className="px-4 py-3 align-top">
                    <PriorityBadge priority={project.priority} />
                  </td>
                  <td className="px-4 py-3 align-top">
                    <span
                      className={cn(
                        'tabular-nums',
                        overdue
                          ? 'font-medium text-rose-600 dark:text-rose-400'
                          : 'text-[var(--color-ink)]',
                      )}
                    >
                      {formatDate(project.dueDate)}
                    </span>
                    {overdue ? (
                      <span className="mt-1 block text-xs text-rose-600 dark:text-rose-400">
                        Overdue
                      </span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 align-top text-[var(--color-ink)]">
                    {project.owner}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="flex justify-end gap-1">
                      <IconButton
                        label={`Edit ${project.name}`}
                        onClick={() => onEdit(project)}
                      >
                        <Pencil className="h-4 w-4" />
                      </IconButton>
                      <IconButton
                        label={`Delete ${project.name}`}
                        onClick={() => onDelete(project)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </IconButton>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

type ProjectPaginationProps = {
  page: number
  totalPages: number
  total: number
  pageSize: number
  onPageChange: (page: number) => void
}

export function ProjectPagination({
  page,
  totalPages,
  total,
  pageSize,
  onPageChange,
}: ProjectPaginationProps) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, total)

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-[var(--color-ink-muted)]">
        Showing{' '}
        <span className="font-medium text-[var(--color-ink)]">
          {start}–{end}
        </span>{' '}
        of <span className="font-medium text-[var(--color-ink)]">{total}</span>
      </p>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>
        <span className="min-w-24 text-center text-sm text-[var(--color-ink-muted)]">
          Page {page} of {totalPages}
        </span>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  )
}
