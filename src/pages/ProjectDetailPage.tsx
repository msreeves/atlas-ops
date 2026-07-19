import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader } from '@/components/ui/Card'
import { DeleteProjectDialog } from '@/features/projects/components/DeleteProjectDialog'
import {
  PriorityBadge,
  ProjectStatusBadge,
} from '@/features/projects/components/ProjectBadges'
import { ProjectFormModal } from '@/features/projects/components/ProjectFormModal'
import {
  useDeleteProject,
  useProject,
  useUpdateProject,
} from '@/features/projects/hooks/use-projects'
import { isProjectOverdue } from '@/features/projects/lib/dates'
import type { ProjectFormValues } from '@/features/projects/schema'
import { useDocumentTitle } from '@/lib/use-document-title'
import { formatDate, formatDateTime } from '@/lib/format'
import { cn } from '@/lib/cn'

export function ProjectDetailPage() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const projectQuery = useProject(projectId)
  const updateMutation = useUpdateProject()
  const deleteMutation = useDeleteProject()
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  useDocumentTitle(projectQuery.data?.name ?? 'Project')

  if (projectQuery.isLoading) {
    return (
      <div className="mx-auto w-full max-w-3xl">
        <Card status="loading" skeletonClassName="min-h-[24rem]" />
      </div>
    )
  }

  if (projectQuery.isError || !projectQuery.data) {
    return (
      <div className="apd-page apd-page-narrow">
        <Link
          to="/projects"
          className="inline-flex w-fit items-center gap-2 text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to projects
        </Link>
        <Card
          status="error"
          errorTitle="Project not found"
          errorDescription="This project may have been deleted or the link is invalid."
          onRetry={() => void projectQuery.refetch()}
        />
      </div>
    )
  }

  const project = projectQuery.data
  const overdue = isProjectOverdue(project)

  const handleSubmit = async (values: ProjectFormValues) => {
    try {
      await updateMutation.mutateAsync({ id: project.id, input: values })
      setEditOpen(false)
    } catch {
      // Toast from mutation cache; keep modal open.
    }
  }

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(project.id)
      navigate('/projects')
    } catch {
      // Toast from mutation cache; keep dialog open.
    }
  }

  return (
    <div className="apd-page apd-page-narrow">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to projects
          </Link>
          <h2 className="mt-3 text-2xl font-semibold text-[var(--color-ink)]">
            {project.name}
          </h2>
          <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
            {project.description}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setEditOpen(true)}
          >
            <Pencil className="h-4 w-4" aria-hidden />
            Edit
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="text-rose-700 dark:text-rose-300"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="h-4 w-4" aria-hidden />
            Delete
          </Button>
        </div>
      </div>

      <Card hover animate>
        <CardHeader title="Overview" description="Status, priority, and schedule" />
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-ink-muted)]">
              Status
            </dt>
            <dd className="mt-2">
              <ProjectStatusBadge status={project.status} />
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-ink-muted)]">
              Priority
            </dt>
            <dd className="mt-2">
              <PriorityBadge priority={project.priority} />
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-ink-muted)]">
              Due date
            </dt>
            <dd
              className={cn(
                'mt-2 text-sm font-medium',
                overdue
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-[var(--color-ink)]',
              )}
            >
              {formatDate(project.dueDate)}
              {overdue ? ' · Overdue' : ''}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-ink-muted)]">
              Owner
            </dt>
            <dd className="mt-2 text-sm text-[var(--color-ink)]">
              {project.owner}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-ink-muted)]">
              Created
            </dt>
            <dd className="mt-2 text-sm text-[var(--color-ink)]">
              {formatDateTime(project.createdAt)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-ink-muted)]">
              Updated
            </dt>
            <dd className="mt-2 text-sm text-[var(--color-ink)]">
              {formatDateTime(project.updatedAt)}
            </dd>
          </div>
        </dl>
      </Card>

      <ProjectFormModal
        open={editOpen}
        mode="edit"
        initialProject={project}
        submitting={updateMutation.isPending}
        onClose={() => setEditOpen(false)}
        onSubmit={handleSubmit}
      />

      <DeleteProjectDialog
        open={deleteOpen}
        projectName={project.name}
        submitting={deleteMutation.isPending}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  )
}
