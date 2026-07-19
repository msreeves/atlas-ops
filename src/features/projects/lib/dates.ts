import { formatShortDate, todayIsoDate } from '@/lib/format'
import type { Project } from '@/features/projects/types'

export function isProjectOverdue(project: Project): boolean {
  if (project.status === 'completed' || project.status === 'archived') {
    return false
  }
  return project.dueDate < todayIsoDate()
}

export function formatProjectDueDate(value: string): string {
  return formatShortDate(value)
}
