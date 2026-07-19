import type { ReactNode } from 'react'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/cn'

type StatCardProps = {
  label: string
  value: string
  change?: string
  hint?: string
  changeClassName?: string
  changeIcon?: ReactNode
  className?: string
  'aria-label'?: string
}

export function StatCard({
  label,
  value,
  change,
  hint,
  changeClassName,
  changeIcon,
  className,
  'aria-label': ariaLabel,
}: StatCardProps) {
  return (
    <Card
      className={cn('h-full', className)}
      hover
      animate
      aria-label={ariaLabel ?? `${label}: ${value}`}
    >
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--color-ink-muted)]">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--color-ink)]">
        {value}
      </p>
      {change || hint ? (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {change ? (
            <span
              className={cn(
                'inline-flex items-center gap-0.5 font-medium',
                changeClassName ??
                  'text-emerald-600 dark:text-emerald-400',
              )}
            >
              {changeIcon}
              <span>{change}</span>
            </span>
          ) : null}
          {hint ? (
            <span className="text-[var(--color-ink-muted)]">{hint}</span>
          ) : null}
        </div>
      ) : null}
    </Card>
  )
}
