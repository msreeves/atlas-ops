import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import {
  createProject,
  deleteProject,
  getProject,
  listAllProjects,
  listProjects,
  updateProject,
  updateProjectStatus,
} from '@/features/projects/api/projects-api'
import type {
  ProjectInput,
  ProjectListParams,
  ProjectStatus,
} from '@/features/projects/types'

export const projectKeys = {
  all: ['projects'] as const,
  lists: () => [...projectKeys.all, 'list'] as const,
  list: (params: ProjectListParams) =>
    [...projectKeys.lists(), params] as const,
  boards: () => [...projectKeys.all, 'board'] as const,
  board: (params: { search?: string; priority?: ProjectListParams['priority'] }) =>
    [...projectKeys.boards(), params] as const,
  details: () => [...projectKeys.all, 'detail'] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
}

export function useProjectList(params: ProjectListParams) {
  return useQuery({
    queryKey: projectKeys.list(params),
    queryFn: () => listProjects(params),
    placeholderData: (previous) => previous,
  })
}

export function useProjectBoard(params: {
  search?: string
  priority?: ProjectListParams['priority']
}) {
  return useQuery({
    queryKey: projectKeys.board(params),
    queryFn: () => listAllProjects(params),
  })
}

export function useProject(id: string | undefined) {
  return useQuery({
    queryKey: projectKeys.detail(id ?? ''),
    queryFn: async () => {
      if (!id) throw new Error('Missing project id')
      return getProject(id)
    },
    enabled: Boolean(id),
  })
}

export function useCreateProject() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: ProjectInput) => createProject(input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: projectKeys.all })
    },
  })
}

export function useUpdateProject() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: ProjectInput }) =>
      updateProject(id, input),
    onSuccess: async (project) => {
      await queryClient.invalidateQueries({ queryKey: projectKeys.all })
      queryClient.setQueryData(projectKeys.detail(project.id), project)
    },
  })
}

export function useUpdateProjectStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: ProjectStatus }) =>
      updateProjectStatus(id, status),
    onSuccess: async (project) => {
      await queryClient.invalidateQueries({ queryKey: projectKeys.all })
      queryClient.setQueryData(projectKeys.detail(project.id), project)
    },
  })
}

export function useDeleteProject() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteProject(id),
    onSuccess: async (_void, id) => {
      await queryClient.invalidateQueries({ queryKey: projectKeys.all })
      queryClient.removeQueries({ queryKey: projectKeys.detail(id) })
    },
  })
}
