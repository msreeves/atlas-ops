export const TEAM_ROLES = ['admin', 'manager', 'contributor', 'viewer'] as const
export const TEAM_STATUSES = ['active', 'invited', 'disabled'] as const

export const PERMISSION_KEYS = [
  'projects.create',
  'projects.edit',
  'projects.delete',
  'team.manage',
  'analytics.view',
  'settings.manage',
] as const

export type TeamRole = (typeof TEAM_ROLES)[number]
export type TeamStatus = (typeof TEAM_STATUSES)[number]
export type PermissionKey = (typeof PERMISSION_KEYS)[number]

export type TeamMember = {
  id: string
  name: string
  email: string
  title: string
  role: TeamRole
  status: TeamStatus
  location: string
  timezone: string
  bio: string
  joinedAt: string
  lastActiveAt: string
  permissions: PermissionKey[]
}

export type TeamActivityType =
  | 'joined'
  | 'role_changed'
  | 'project_update'
  | 'permission_changed'
  | 'comment'

export type TeamActivity = {
  id: string
  memberId: string
  memberName: string
  type: TeamActivityType
  summary: string
  detail: string
  createdAt: string
}

export type TeamListParams = {
  search?: string
  role?: TeamRole | 'all'
  status?: TeamStatus | 'all'
}

export const ROLE_LABELS: Record<TeamRole, string> = {
  admin: 'Admin',
  manager: 'Manager',
  contributor: 'Contributor',
  viewer: 'Viewer',
}

export const STATUS_LABELS: Record<TeamStatus, string> = {
  active: 'Active',
  invited: 'Invited',
  disabled: 'Disabled',
}

export const PERMISSION_LABELS: Record<PermissionKey, string> = {
  'projects.create': 'Create projects',
  'projects.edit': 'Edit projects',
  'projects.delete': 'Delete projects',
  'team.manage': 'Manage team',
  'analytics.view': 'View analytics',
  'settings.manage': 'Manage settings',
}

export const ROLE_PERMISSIONS: Record<TeamRole, PermissionKey[]> = {
  admin: [...PERMISSION_KEYS],
  manager: [
    'projects.create',
    'projects.edit',
    'projects.delete',
    'analytics.view',
  ],
  contributor: ['projects.create', 'projects.edit', 'analytics.view'],
  viewer: ['analytics.view'],
}
