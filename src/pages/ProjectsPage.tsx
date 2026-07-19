import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { DeleteProjectDialog } from '@/features/projects/components/DeleteProjectDialog'
import { ProjectFilters } from '@/features/projects/components/ProjectFilters'
import { ProjectFormModal } from '@/features/projects/components/ProjectFormModal'
import { ProjectKanbanBoard } from '@/features/projects/components/ProjectKanbanBoard'
import {
  ProjectList,
  ProjectPagination,
} from '@/features/projects/components/ProjectList'
import {
  ProjectsViewToggle,
  type ProjectsViewMode,
} from '@/features/projects/components/ProjectsViewToggle'
import {
  useCreateProject,
  useDeleteProject,
  useProjectList,
  useUpdateProject,
} from '@/features/projects/hooks/use-projects'
import type { ProjectFormValues } from '@/features/projects/schema'
import {
  PROJECT_PRIORITIES,
  PROJECT_STATUSES,
  type Project,
} from '@/features/projects/types'
import {
  parseEnumParam,
  parsePageParam,
  patchSearchParams,
} from '@/lib/search-params'
import { useDebouncedValue } from '@/lib/use-debounced-value'
import { toast } from '@/stores/toast-store'

const PAGE_SIZE = 8

function parseView(value: string | null): ProjectsViewMode {
  return value === 'board' ? 'board' : 'list'
}

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [draftSearch, setDraftSearch] = useState(
    () => searchParams.get('q') ?? '',
  )
  const debouncedSearch = useDebouncedValue(draftSearch, 300)
  const [formOpen, setFormOpen] = useState(false)
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create')
  const [editing, setEditing] = useState<Project | null>(null)
  const [deleting, setDeleting] = useState<Project | null>(null)

  const view = parseView(searchParams.get('view'))

  const filters = useMemo(
    () => ({
      search: searchParams.get('q') ?? '',
      status: parseEnumParam(searchParams.get('status'), PROJECT_STATUSES),
      priority: parseEnumParam(searchParams.get('priority'), PROJECT_PRIORITIES),
      page: parsePageParam(searchParams.get('page')),
      pageSize: PAGE_SIZE,
    }),
    [searchParams],
  )

  const listQuery = useProjectList(filters)
  const createMutation = useCreateProject()
  const updateMutation = useUpdateProject()
  const deleteMutation = useDeleteProject()

  const updateParams = (patch: Record<string, string | null>) => {
    setSearchParams((current) => patchSearchParams(current, patch))
  }

  useEffect(() => {
    const current = searchParams.get('q') ?? ''
    if (debouncedSearch === current) return
    updateParams({ q: debouncedSearch, page: '1' })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sync debounced search only
  }, [debouncedSearch])

  const openCreate = () => {
    setFormMode('create')
    setEditing(null)
    setFormOpen(true)
  }

  const openEdit = (project: Project) => {
    setFormMode('edit')
    setEditing(project)
    setFormOpen(true)
  }

  const handleSubmit = async (values: ProjectFormValues) => {
    try {
      if (formMode === 'create') {
        await createMutation.mutateAsync(values)
        toast('Project created', 'success')
      } else if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, input: values })
        toast('Project updated', 'success')
      }
      setFormOpen(false)
      setEditing(null)
    } catch {
      // Global mutation toast handles the error; keep the modal open.
    }
  }

  const handleDelete = async () => {
    if (!deleting) return
    try {
      await deleteMutation.mutateAsync(deleting.id)
      toast('Project deleted', 'success')
      setDeleting(null)
    } catch {
      // Keep dialog open; toast from mutation cache.
    }
  }

  return (
    <div className="apd-page">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-lg font-semibold text-[var(--color-ink)]">
            Projects
          </p>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            Switch between list and kanban views. Drag cards to update status.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ProjectsViewToggle
            value={view}
            onChange={(next) =>
              updateParams({
                view: next === 'list' ? null : next,
                page:
                  next === 'board'
                    ? null
                    : filters.page > 1
                      ? String(filters.page)
                      : null,
                status: next === 'board' ? null : filters.status,
              })
            }
          />
          <Button type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden />
            New project
          </Button>
        </div>
      </div>

      <Card hover>
        <ProjectFilters
          search={draftSearch}
          status={filters.status}
          priority={filters.priority}
          showStatusFilter={view === 'list'}
          onSearchChange={setDraftSearch}
          onStatusChange={(value) =>
            updateParams({ status: value, page: '1' })
          }
          onPriorityChange={(value) =>
            updateParams({ priority: value, page: '1' })
          }
        />
      </Card>

      {view === 'board' ? (
        <ProjectKanbanBoard
          search={filters.search}
          priority={filters.priority}
        />
      ) : listQuery.isLoading ? (
        <Card status="loading" skeletonClassName="min-h-[20rem]" />
      ) : listQuery.isError ? (
        <Card
          status="error"
          errorTitle="Couldn’t load projects"
          errorDescription="The mock projects API failed. Try again."
          onRetry={() => void listQuery.refetch()}
        />
      ) : (
        <>
          <ProjectList
            projects={listQuery.data?.items ?? []}
            onEdit={openEdit}
            onDelete={setDeleting}
          />
          <ProjectPagination
            page={listQuery.data?.page ?? 1}
            totalPages={listQuery.data?.totalPages ?? 1}
            total={listQuery.data?.total ?? 0}
            pageSize={PAGE_SIZE}
            onPageChange={(page) => updateParams({ page: String(page) })}
          />
        </>
      )}

      <ProjectFormModal
        open={formOpen}
        mode={formMode}
        initialProject={editing}
        submitting={createMutation.isPending || updateMutation.isPending}
        onClose={() => {
          setFormOpen(false)
          setEditing(null)
        }}
        onSubmit={handleSubmit}
      />

      <DeleteProjectDialog
        open={Boolean(deleting)}
        projectName={deleting?.name}
        submitting={deleteMutation.isPending}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
      />
    </div>
  )
}
