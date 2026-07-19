export const PROJECT_STATUSES = [
  'planned',
  'active',
  'paused',
  'completed',
  'archived',
] as const

export const PROJECT_PRIORITIES = ['low', 'medium', 'high', 'critical'] as const

export type ProjectStatus = (typeof PROJECT_STATUSES)[number]
export type ProjectPriority = (typeof PROJECT_PRIORITIES)[number]

export type Project = {
  id: string
  name: string
  description: string
  status: ProjectStatus
  priority: ProjectPriority
  dueDate: string
  owner: string
  createdAt: string
  updatedAt: string
}

export type ProjectInput = {
  name: string
  description: string
  status: ProjectStatus
  priority: ProjectPriority
  dueDate: string
  owner: string
}

export type ProjectListParams = {
  search?: string
  status?: ProjectStatus | 'all'
  priority?: ProjectPriority | 'all'
  page?: number
  pageSize?: number
}

export type ProjectListResult = {
  items: Project[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  planned: 'Planned',
  active: 'Active',
  paused: 'Paused',
  completed: 'Completed',
  archived: 'Archived',
}

export const PRIORITY_LABELS: Record<ProjectPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
}
