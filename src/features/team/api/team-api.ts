import {
  teamSeedActivity,
  teamSeedMembers,
} from '@/features/team/data/seed'
import { clone, delay } from '@/lib/mock-api'
import type {
  TeamActivity,
  TeamListParams,
  TeamMember,
  TeamRole,
} from '@/features/team/types'
import { ROLE_PERMISSIONS } from '@/features/team/types'

let members: TeamMember[] = clone(teamSeedMembers)
let activity: TeamActivity[] = clone(teamSeedActivity)

export async function listTeamMembers(
  params: TeamListParams = {},
): Promise<TeamMember[]> {
  await delay()
  const search = params.search?.trim().toLowerCase() ?? ''
  const role = params.role ?? 'all'
  const status = params.status ?? 'all'

  return members
    .filter((member) => {
      if (role !== 'all' && member.role !== role) return false
      if (status !== 'all' && member.status !== status) return false
      if (!search) return true
      return (
        member.name.toLowerCase().includes(search) ||
        member.email.toLowerCase().includes(search) ||
        member.title.toLowerCase().includes(search)
      )
    })
    .map(clone)
    .sort((a, b) => a.name.localeCompare(b.name))
}

export async function getTeamMember(id: string): Promise<TeamMember> {
  await delay()
  const member = members.find((item) => item.id === id)
  if (!member) throw new Error('Team member not found')
  return clone(member)
}

export async function listTeamActivity(memberId?: string): Promise<TeamActivity[]> {
  await delay()
  const items = memberId
    ? activity.filter((item) => item.memberId === memberId)
    : activity
  return items
    .slice()
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map(clone)
}

export async function updateMemberRole(
  id: string,
  role: TeamRole,
): Promise<TeamMember> {
  await delay()
  const index = members.findIndex((item) => item.id === id)
  if (index === -1) throw new Error('Team member not found')

  const previous = members[index]
  const updated: TeamMember = {
    ...previous,
    role,
    permissions: ROLE_PERMISSIONS[role],
  }
  members = [
    ...members.slice(0, index),
    updated,
    ...members.slice(index + 1),
  ]

  activity = [
    {
      id: `act_${crypto.randomUUID().slice(0, 8)}`,
      memberId: updated.id,
      memberName: updated.name,
      type: 'role_changed',
      summary: `Role updated to ${role}`,
      detail: `Permissions synced to the ${role} role template.`,
      createdAt: new Date().toISOString(),
    },
    ...activity,
  ]

  return clone(updated)
}

export async function updateMemberPermissions(
  id: string,
  permissions: TeamMember['permissions'],
): Promise<TeamMember> {
  await delay()
  const index = members.findIndex((item) => item.id === id)
  if (index === -1) throw new Error('Team member not found')

  const updated: TeamMember = {
    ...members[index],
    permissions: [...permissions],
  }
  members = [
    ...members.slice(0, index),
    updated,
    ...members.slice(index + 1),
  ]

  activity = [
    {
      id: `act_${crypto.randomUUID().slice(0, 8)}`,
      memberId: updated.id,
      memberName: updated.name,
      type: 'permission_changed',
      summary: 'Custom permissions updated',
      detail: `${permissions.length} permission${permissions.length === 1 ? '' : 's'} enabled.`,
      createdAt: new Date().toISOString(),
    },
    ...activity,
  ]

  return clone(updated)
}
