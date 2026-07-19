import type { ReactNode } from 'react'
import { Card, CardHeader } from '@/components/ui/Card'
import { cn } from '@/lib/cn'

type ChartCardProps = {
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
  heightClassName?: string
  ariaLabel: string
}

export function ChartCard({
  title,
  description,
  action,
  children,
  className,
  heightClassName = 'h-64',
  ariaLabel,
}: ChartCardProps) {
  return (
    <Card className={cn('h-full', className)} hover animate>
      <CardHeader title={title} description={description} action={action} />
      <div
        className={cn('w-full', heightClassName)}
        role="img"
        aria-label={ariaLabel}
      >
        {children}
      </div>
    </Card>
  )
}
