import { useMemo, useState } from 'react'
import {
  KanbanBoard,
  type KanbanColumnConfig,
  type KanbanItemsByColumn,
} from '@/components/kanban'
import { Card } from '@/components/ui/Card'
import { ProjectKanbanCard } from '@/features/projects/components/ProjectKanbanCard'
import {
  useProjectBoard,
  useUpdateProjectStatus,
} from '@/features/projects/hooks/use-projects'
import {
  PROJECT_STATUSES,
  STATUS_LABELS,
  type Project,
  type ProjectPriority,
  type ProjectStatus,
} from '@/features/projects/types'
import { toast } from '@/stores/toast-store'

const COLUMNS: KanbanColumnConfig[] = PROJECT_STATUSES.map((status) => ({
  id: status,
  title: STATUS_LABELS[status],
}))

function isProjectStatus(value: string): value is ProjectStatus {
  return (PROJECT_STATUSES as readonly string[]).includes(value)
}

function groupByStatus(projects: Project[]): KanbanItemsByColumn<Project> {
  const grouped = Object.fromEntries(
    PROJECT_STATUSES.map((status) => [status, [] as Project[]]),
  ) as KanbanItemsByColumn<Project>

  projects.forEach((project) => {
    grouped[project.status].push(project)
  })

  return grouped
}

type ProjectKanbanBoardProps = {
  search: string
  priority: ProjectPriority | 'all'
}

export function ProjectKanbanBoard({
  search,
  priority,
}: ProjectKanbanBoardProps) {
  const boardQuery = useProjectBoard({ search, priority })
  const statusMutation = useUpdateProjectStatus()
  const [boardError, setBoardError] = useState<string | null>(null)

  const itemsByColumn = useMemo(
    () => groupByStatus(boardQuery.data ?? []),
    [boardQuery.data],
  )

  if (boardQuery.isLoading) {
    return <Card status="loading" skeletonClassName="min-h-[24rem]" />
  }

  if (boardQuery.isError) {
    return (
      <Card
        status="error"
        errorTitle="Couldn’t load board"
        errorDescription="The mock projects board failed to load."
        onRetry={() => void boardQuery.refetch()}
      />
    )
  }

  return (
    <div className="space-y-3">
      {boardError ? (
        <p className="rounded-md border border-rose-300 bg-rose-50 px-3 py-2 text-sm text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-100" role="alert">
          {boardError}
        </p>
      ) : null}
      <KanbanBoard
        columns={COLUMNS}
        itemsByColumn={itemsByColumn}
        renderCard={(project) => <ProjectKanbanCard project={project} />}
        renderOverlay={(project) => (
          <ProjectKanbanCard project={project} overlay />
        )}
        onDragEndCommit={async (_next, result) => {
          if (result.fromColumnId === result.toColumnId) return
          if (!isProjectStatus(result.toColumnId)) {
            throw new Error('Invalid column')
          }
          setBoardError(null)
          try {
            await statusMutation.mutateAsync({
              id: result.itemId,
              status: result.toColumnId,
            })
            toast('Project status updated', 'success')
          } catch (error) {
            const message =
              error instanceof Error
                ? error.message
                : 'Couldn’t update project status'
            setBoardError(message)
            throw error
          }
        }}
      />
    </div>
  )
}
