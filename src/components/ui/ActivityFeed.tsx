import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Card, CardHeader } from '@/components/ui/Card'
import { cn } from '@/lib/cn'

export type ActivityFeedEntry = {
  id: string
  title: string
  detail: string
  time: string
  icon: LucideIcon
  iconClassName: string
  /** Optional secondary line under the title (e.g. member name). */
  meta?: string
}

type ActivityFeedProps = {
  title: string
  description: string
  items: ActivityFeedEntry[]
  emptyMessage?: string
  /** `plain` = divider list; `boxed` = bordered rows. */
  variant?: 'plain' | 'boxed'
  footer?: ReactNode
  className?: string
}

export function ActivityFeed({
  title,
  description,
  items,
  emptyMessage = 'No activity recorded yet.',
  variant = 'plain',
  footer,
  className,
}: ActivityFeedProps) {
  return (
    <Card className={cn('h-full', className)} hover animate>
      <CardHeader title={title} description={description} />
      {items.length === 0 ? (
        <p className="text-sm text-[var(--color-ink-muted)]">{emptyMessage}</p>
      ) : (
        <ul
          className={cn(
            variant === 'plain' && 'divide-y divide-[var(--color-border)]',
            variant === 'boxed' && 'space-y-3',
          )}
        >
          {items.map((item) => {
            const Icon = item.icon
            return (
              <li
                key={item.id}
                className={cn(
                  'flex gap-3',
                  variant === 'plain' && 'py-3 first:pt-0 last:pb-0',
                  variant === 'boxed' &&
                    'rounded-md border border-[var(--color-border)] p-3',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--color-surface)]',
                    item.iconClassName,
                  )}
                  aria-hidden
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="text-sm font-medium text-[var(--color-ink)]">
                      {item.title}
                    </p>
                    <time className="shrink-0 text-xs text-[var(--color-ink-muted)]">
                      {item.time}
                    </time>
                  </div>
                  {item.meta ? (
                    <p className="mt-0.5 text-xs font-medium text-[var(--color-ink-muted)]">
                      {item.meta}
                    </p>
                  ) : null}
                  <p
                    className={cn(
                      'text-xs leading-relaxed text-[var(--color-ink-muted)]',
                      item.meta ? 'mt-1' : 'mt-0.5',
                    )}
                  >
                    {item.detail}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      )}
      {footer}
    </Card>
  )
}
