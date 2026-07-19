import { Link } from 'react-router-dom'
import { ArrowRight, FolderPlus, LineChart, Settings } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Card, CardHeader } from '@/components/ui/Card'
import type { QuickAction } from '@/features/dashboard/types'

const actionIcons: Record<string, LucideIcon> = {
  'new-project': FolderPlus,
  'view-analytics': LineChart,
  'open-settings': Settings,
}

type QuickActionsProps = {
  actions: QuickAction[]
}

export function QuickActions({ actions }: QuickActionsProps) {
  return (
    <Card className="h-full" hover animate>
      <CardHeader
        title="Quick actions"
        description="Jump into common tasks"
      />
      <ul className="space-y-2">
        {actions.map((action) => {
          const Icon = actionIcons[action.id] ?? ArrowRight

          return (
            <li key={action.id}>
              <Link
                to={action.to}
                className="group flex items-center gap-3 rounded-md border border-[var(--color-border)] px-3 py-3 transition-colors hover:border-brand-500 hover:bg-[var(--color-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-100"
                  aria-hidden
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-[var(--color-ink)]">
                    {action.label}
                  </span>
                  <span className="block text-xs text-[var(--color-ink-muted)]">
                    {action.description}
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-brand-600"
                  aria-hidden
                />
              </Link>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
