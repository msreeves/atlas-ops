import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { TeamActivityFeed } from '@/features/team/components/TeamActivityFeed'
import { TeamFilters } from '@/features/team/components/TeamFilters'
import { TeamMemberList } from '@/features/team/components/TeamMemberList'
import {
  useTeamActivity,
  useTeamMembers,
} from '@/features/team/hooks/use-team'
import { TEAM_ROLES, TEAM_STATUSES } from '@/features/team/types'
import { parseEnumParam, patchSearchParams } from '@/lib/search-params'
import { useDebouncedValue } from '@/lib/use-debounced-value'

export function TeamPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [draftSearch, setDraftSearch] = useState(
    () => searchParams.get('q') ?? '',
  )
  const debouncedSearch = useDebouncedValue(draftSearch, 300)

  const filters = useMemo(
    () => ({
      search: searchParams.get('q') ?? '',
      role: parseEnumParam(searchParams.get('role'), TEAM_ROLES),
      status: parseEnumParam(searchParams.get('status'), TEAM_STATUSES),
    }),
    [searchParams],
  )

  const membersQuery = useTeamMembers(filters)
  const activityQuery = useTeamActivity()

  const updateParams = (patch: Record<string, string | null>) => {
    setSearchParams((current) => patchSearchParams(current, patch))
  }

  useEffect(() => {
    const current = searchParams.get('q') ?? ''
    if (debouncedSearch === current) return
    updateParams({ q: debouncedSearch })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sync debounced search only
  }, [debouncedSearch])

  return (
    <div className="apd-page">
      <div>
        <p className="text-lg font-semibold text-[var(--color-ink)]">Team</p>
        <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
          Browse members, open profiles, and review recent workspace activity.
        </p>
      </div>

      <Card hover>
        <TeamFilters
          search={draftSearch}
          role={filters.role}
          status={filters.status}
          onSearchChange={setDraftSearch}
          onRoleChange={(value) => updateParams({ role: value })}
          onStatusChange={(value) => updateParams({ status: value })}
        />
      </Card>

      <div className="grid gap-4 xl:grid-cols-5">
        <div className="xl:col-span-3">
          {membersQuery.isLoading ? (
            <Card status="loading" skeletonClassName="min-h-[20rem]" />
          ) : membersQuery.isError ? (
            <Card
              status="error"
              errorTitle="Couldn’t load team"
              errorDescription="The mock team API failed. Try again."
              onRetry={() => void membersQuery.refetch()}
            />
          ) : (
            <TeamMemberList members={membersQuery.data ?? []} />
          )}
        </div>
        <div className="xl:col-span-2">
          {activityQuery.isLoading ? (
            <Card status="loading" skeletonClassName="min-h-[20rem]" />
          ) : activityQuery.isError ? (
            <Card
              status="error"
              errorTitle="Couldn’t load activity"
              onRetry={() => void activityQuery.refetch()}
            />
          ) : (
            <TeamActivityFeed items={activityQuery.data ?? []} />
          )}
        </div>
      </div>
    </div>
  )
}
