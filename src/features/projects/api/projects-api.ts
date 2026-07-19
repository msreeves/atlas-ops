import { createSeedProjects } from '@/features/projects/data/seed'
import { clone, delay } from '@/lib/mock-api'
import type {
  Project,
  ProjectInput,
  ProjectListParams,
  ProjectListResult,
} from '@/features/projects/types'

let projects: Project[] = createSeedProjects()

export function resetProjectsStore() {
  projects = createSeedProjects()
}

export async function listProjects(
  params: ProjectListParams = {},
): Promise<ProjectListResult> {
  await delay()

  const search = params.search?.trim().toLowerCase() ?? ''
  const status = params.status ?? 'all'
  const priority = params.priority ?? 'all'
  const pageSize = Math.max(1, params.pageSize ?? 8)
  const page = Math.max(1, params.page ?? 1)

  let filtered = [...projects]

  if (search) {
    filtered = filtered.filter(
      (project) =>
        project.name.toLowerCase().includes(search) ||
        project.description.toLowerCase().includes(search) ||
        project.owner.toLowerCase().includes(search),
    )
  }

  if (status !== 'all') {
    filtered = filtered.filter((project) => project.status === status)
  }

  if (priority !== 'all') {
    filtered = filtered.filter((project) => project.priority === priority)
  }

  filtered.sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * pageSize
  const items = filtered.slice(start, start + pageSize).map(clone)

  return {
    items,
    total,
    page: safePage,
    pageSize,
    totalPages,
  }
}

export async function getProject(id: string): Promise<Project> {
  await delay()
  const project = projects.find((item) => item.id === id)
  if (!project) {
    throw new Error('Project not found')
  }
  return clone(project)
}

export async function createProject(input: ProjectInput): Promise<Project> {
  await delay()
  const now = new Date().toISOString()
  const project: Project = {
    ...input,
    id: `prj_${crypto.randomUUID().slice(0, 8)}`,
    createdAt: now,
    updatedAt: now,
  }
  projects = [project, ...projects]
  return clone(project)
}

export async function updateProject(
  id: string,
  input: ProjectInput,
): Promise<Project> {
  await delay()
  const index = projects.findIndex((item) => item.id === id)
  if (index === -1) {
    throw new Error('Project not found')
  }
  const updated: Project = {
    ...projects[index],
    ...input,
    updatedAt: new Date().toISOString(),
  }
  projects = [
    ...projects.slice(0, index),
    updated,
    ...projects.slice(index + 1),
  ]
  return clone(updated)
}

export async function listAllProjects(params: {
  search?: string
  priority?: ProjectListParams['priority']
} = {}): Promise<Project[]> {
  const result = await listProjects({
    search: params.search,
    priority: params.priority,
    status: 'all',
    page: 1,
    pageSize: 1000,
  })
  return result.items
}

export async function updateProjectStatus(
  id: string,
  status: Project['status'],
): Promise<Project> {
  await delay(160)
  const index = projects.findIndex((item) => item.id === id)
  if (index === -1) {
    throw new Error('Project not found')
  }
  const updated: Project = {
    ...projects[index],
    status,
    updatedAt: new Date().toISOString(),
  }
  projects = [
    ...projects.slice(0, index),
    updated,
    ...projects.slice(index + 1),
  ]
  return clone(updated)
}

export async function deleteProject(id: string): Promise<void> {
  await delay()
  const exists = projects.some((item) => item.id === id)
  if (!exists) {
    throw new Error('Project not found')
  }
  projects = projects.filter((item) => item.id !== id)
}
