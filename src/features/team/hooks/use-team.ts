import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  getTeamMember,
  listTeamActivity,
  listTeamMembers,
  updateMemberPermissions,
  updateMemberRole,
} from '@/features/team/api/team-api'
import type {
  PermissionKey,
  TeamListParams,
  TeamRole,
} from '@/features/team/types'

export const teamKeys = {
  all: ['team'] as const,
  lists: () => [...teamKeys.all, 'list'] as const,
  list: (params: TeamListParams) => [...teamKeys.lists(), params] as const,
  details: () => [...teamKeys.all, 'detail'] as const,
  detail: (id: string) => [...teamKeys.details(), id] as const,
  activity: (memberId?: string) =>
    [...teamKeys.all, 'activity', memberId ?? 'all'] as const,
}

export function useTeamMembers(params: TeamListParams) {
  return useQuery({
    queryKey: teamKeys.list(params),
    queryFn: () => listTeamMembers(params),
    placeholderData: (previous) => previous,
  })
}

export function useTeamMember(id: string | undefined) {
  return useQuery({
    queryKey: teamKeys.detail(id ?? ''),
    queryFn: async () => {
      if (!id) throw new Error('Missing member id')
      return getTeamMember(id)
    },
    enabled: Boolean(id),
  })
}

export function useTeamActivity(memberId?: string) {
  return useQuery({
    queryKey: teamKeys.activity(memberId),
    queryFn: () => listTeamActivity(memberId),
  })
}

export function useUpdateMemberRole() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, role }: { id: string; role: TeamRole }) =>
      updateMemberRole(id, role),
    onSuccess: async (member) => {
      await queryClient.invalidateQueries({ queryKey: teamKeys.all })
      queryClient.setQueryData(teamKeys.detail(member.id), member)
    },
  })
}

export function useUpdateMemberPermissions() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      permissions,
    }: {
      id: string
      permissions: PermissionKey[]
    }) => updateMemberPermissions(id, permissions),
    onSuccess: async (member) => {
      await queryClient.invalidateQueries({ queryKey: teamKeys.all })
      queryClient.setQueryData(teamKeys.detail(member.id), member)
    },
  })
}
