import { Link } from 'react-router-dom'
import { Avatar } from '@/components/ui/Avatar'
import { Card } from '@/components/ui/Card'
import {
  RoleBadge,
  MemberStatusBadge,
} from '@/features/team/components/TeamBadges'
import type { TeamMember } from '@/features/team/types'

type TeamMemberListProps = {
  members: TeamMember[]
}

export function TeamMemberList({ members }: TeamMemberListProps) {
  if (members.length === 0) {
    return (
      <Card animate>
        <p className="text-sm font-medium text-[var(--color-ink)]">
          No team members match
        </p>
        <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
          Try clearing search or widening role and status filters.
        </p>
      </Card>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {members.map((member) => (
        <Card key={member.id} hover animate className="h-full">
          <Link
            to={`/team/${member.id}`}
            className="flex h-full flex-col gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <div className="flex items-start gap-3">
              <Avatar name={member.name} />
              <div className="min-w-0">
                <p className="truncate font-medium text-[var(--color-ink)]">
                  {member.name}
                </p>
                <p className="truncate text-xs text-[var(--color-ink-muted)]">
                  {member.title}
                </p>
              </div>
            </div>
            <p className="line-clamp-2 text-xs text-[var(--color-ink-muted)]">
              {member.bio}
            </p>
            <div className="mt-auto flex flex-wrap gap-2">
              <RoleBadge role={member.role} />
              <MemberStatusBadge status={member.status} />
            </div>
          </Link>
        </Card>
      ))}
    </div>
  )
}
