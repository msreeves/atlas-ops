import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { Card, CardHeader } from '@/components/ui/Card'
import { FieldSelect } from '@/components/ui/Field'
import { TeamActivityFeed } from '@/features/team/components/TeamActivityFeed'
import { PermissionMatrix } from '@/features/team/components/PermissionMatrix'
import {
  RoleBadge,
  MemberStatusBadge,
} from '@/features/team/components/TeamBadges'
import {
  useTeamActivity,
  useTeamMember,
  useUpdateMemberPermissions,
  useUpdateMemberRole,
} from '@/features/team/hooks/use-team'
import {
  ROLE_LABELS,
  TEAM_ROLES,
  type PermissionKey,
  type TeamRole,
} from '@/features/team/types'
import { formatDate, formatDateTime } from '@/lib/format'
import { useDocumentTitle } from '@/lib/use-document-title'
import { toast } from '@/stores/toast-store'

function isTeamRole(value: string): value is TeamRole {
  return (TEAM_ROLES as readonly string[]).includes(value)
}

export function TeamMemberPage() {
  const { memberId } = useParams()
  const memberQuery = useTeamMember(memberId)
  const activityQuery = useTeamActivity(memberId)
  const roleMutation = useUpdateMemberRole()
  const permissionsMutation = useUpdateMemberPermissions()

  const [draftPermissions, setDraftPermissions] = useState<PermissionKey[]>([])

  useDocumentTitle(memberQuery.data?.name ?? 'Team member')

  useEffect(() => {
    if (memberQuery.data) {
      setDraftPermissions(memberQuery.data.permissions)
    }
  }, [memberQuery.data])

  if (memberQuery.isLoading) {
    return (
      <div className="mx-auto w-full max-w-5xl">
        <Card status="loading" skeletonClassName="min-h-[24rem]" />
      </div>
    )
  }

  if (memberQuery.isError || !memberQuery.data) {
    return (
      <div className="apd-page apd-page-mid">
        <Link
          to="/team"
          className="inline-flex w-fit items-center gap-2 text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to team
        </Link>
        <Card
          status="error"
          errorTitle="Member not found"
          errorDescription="This profile may be unavailable or the link is invalid."
          onRetry={() => void memberQuery.refetch()}
        />
      </div>
    )
  }

  const member = memberQuery.data
  const canEdit = member.status !== 'disabled'

  return (
    <div className="apd-page apd-page-mid">
      <div>
        <Link
          to="/team"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to team
        </Link>
      </div>

      <Card hover animate>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <Avatar name={member.name} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-semibold text-[var(--color-ink)]">
                {member.name}
              </h2>
              <RoleBadge role={member.role} />
              <MemberStatusBadge status={member.status} />
            </div>
            <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
              {member.title}
            </p>
            <p className="mt-3 max-w-2xl text-sm text-[var(--color-ink)]">
              {member.bio}
            </p>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-wide text-[var(--color-ink-muted)]">
                  Email
                </dt>
                <dd className="mt-1 text-[var(--color-ink)]">{member.email}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-[var(--color-ink-muted)]">
                  Location
                </dt>
                <dd className="mt-1 text-[var(--color-ink)]">
                  {member.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-[var(--color-ink-muted)]">
                  Timezone
                </dt>
                <dd className="mt-1 text-[var(--color-ink)]">
                  {member.timezone}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-[var(--color-ink-muted)]">
                  Joined
                </dt>
                <dd className="mt-1 text-[var(--color-ink)]">
                  {formatDate(member.joinedAt)}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-[var(--color-ink-muted)]">
                  Last active
                </dt>
                <dd className="mt-1 text-[var(--color-ink)]">
                  {formatDateTime(member.lastActiveAt)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card hover animate>
          <CardHeader
            title="Role"
            description="Changing role resets permissions to the role template"
          />
          <FieldSelect
            label="Workspace role"
            name="role"
            value={member.role}
            disabled={!canEdit || roleMutation.isPending}
            onChange={(event) => {
              const nextRole = event.target.value
              if (!isTeamRole(nextRole)) return
              void roleMutation
                .mutateAsync({ id: member.id, role: nextRole })
                .then(() => toast('Role updated', 'success'))
                .catch(() => {
                  // Toast from mutation cache.
                })
            }}
          >
            {TEAM_ROLES.map((role) => (
              <option key={role} value={role}>
                {ROLE_LABELS[role]}
              </option>
            ))}
          </FieldSelect>
          {!canEdit ? (
            <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
              Disabled members cannot have role or permission changes.
            </p>
          ) : null}
        </Card>

        <PermissionMatrix
          value={draftPermissions}
          editable={canEdit}
          saving={permissionsMutation.isPending}
          onChange={setDraftPermissions}
          onSave={() => {
            void permissionsMutation
              .mutateAsync({
                id: member.id,
                permissions: draftPermissions,
              })
              .then(() => toast('Permissions saved', 'success'))
              .catch(() => {
                // Toast from mutation cache.
              })
          }}
        />
      </div>

      {activityQuery.isLoading ? (
        <Card status="loading" skeletonClassName="min-h-[16rem]" />
      ) : activityQuery.isError ? (
        <Card
          status="error"
          errorTitle="Couldn’t load member activity"
          onRetry={() => void activityQuery.refetch()}
        />
      ) : (
        <TeamActivityFeed
          items={activityQuery.data ?? []}
          title="Member activity"
          description={`Recent events for ${member.name}`}
          showMemberName={false}
        />
      )}
    </div>
  )
}
