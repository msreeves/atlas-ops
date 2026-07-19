import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import { useSettingsStore } from '@/features/settings/store/settings-store'

export type CardPadding = 'none' | 'sm' | 'md'
export type CardStatus = 'ready' | 'loading' | 'error'

const paddingClasses: Record<CardPadding, string> = {
  none: '',
  sm: 'apd-pad-sm',
  md: 'apd-pad-md',
}

type CardA11yContextValue = {
  titleId: string
  registerTitle: () => void
}

const CardA11yContext = createContext<CardA11yContextValue | null>(null)

type CardProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onClick'> & {
  children?: ReactNode
  padding?: CardPadding
  /** Soft lift + border emphasis on hover/focus. */
  hover?: boolean
  /** Enter animation (honours prefers-reduced-motion). */
  animate?: boolean
  status?: CardStatus
  /** Extra classes for the loading skeleton block. */
  skeletonClassName?: string
  errorTitle?: string
  errorDescription?: string
  onRetry?: () => void
  onClick?: (
    event: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>,
  ) => void
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    children,
    className,
    padding = 'md',
    hover = false,
    animate = false,
    status = 'ready',
    skeletonClassName = 'min-h-[7rem]',
    errorTitle = 'Something went wrong',
    errorDescription = 'We couldn’t load this section. Please try again.',
    onRetry,
    onClick,
    onKeyDown,
    role,
    ...rest
  },
  ref,
) {
  const prefersReducedMotion = useReducedMotion()
  const settingsReduceMotion = useSettingsStore(
    (s) => s.appearance.reduceMotion,
  )
  const titleId = useId()
  const [hasTitle, setHasTitle] = useState(false)
  const isInteractive = typeof onClick === 'function'
  const isBusy = status === 'loading'
  const isError = status === 'error'
  const shouldAnimate =
    animate && !prefersReducedMotion && !settingsReduceMotion

  const a11y = useMemo<CardA11yContextValue>(
    () => ({
      titleId,
      registerTitle: () => setHasTitle(true),
    }),
    [titleId],
  )

  const shellClass = cn(
    'rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)]',
    'transition-[border-color,box-shadow,transform] duration-200 ease-out',
    status === 'ready' && padding !== 'none' ? paddingClasses[padding] : '',
    hover &&
      !isBusy &&
      !isError &&
      'hover:-translate-y-0.5 hover:border-brand-500/40 hover:shadow-md hover:shadow-slate-900/5 dark:hover:shadow-black/30',
    isInteractive &&
      'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]',
    className,
  )

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (!isInteractive || event.defaultPrevented) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onClick?.(event)
    }
  }

  const content = isBusy ? (
    <CardSkeleton className={cn(paddingClasses[padding], skeletonClassName)} />
  ) : isError ? (
    <CardError
      className={paddingClasses[padding]}
      title={errorTitle}
      description={errorDescription}
      onRetry={onRetry}
    />
  ) : (
    children
  )

  return (
    <CardA11yContext.Provider value={a11y}>
      <div
        ref={ref}
        className={shellClass}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        role={
          isError
            ? 'alert'
            : role ?? (hasTitle || rest['aria-label'] ? 'region' : undefined)
        }
        aria-labelledby={hasTitle ? titleId : undefined}
        aria-busy={isBusy || undefined}
        aria-live={isBusy ? 'polite' : isError ? 'assertive' : undefined}
        tabIndex={isInteractive ? 0 : undefined}
        {...rest}
      >
        {shouldAnimate ? (
          <motion.div
            className="h-full"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {content}
          </motion.div>
        ) : (
          content
        )}
      </div>
    </CardA11yContext.Provider>
  )
})

type CardHeaderProps = {
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function CardHeader({
  title,
  description,
  action,
  className,
}: CardHeaderProps) {
  const ctx = useContext(CardA11yContext)
  const fallbackId = useId()
  const id = ctx?.titleId ?? fallbackId

  useEffect(() => {
    ctx?.registerTitle()
  }, [ctx])

  return (
    <div className={cn('mb-4 flex items-start justify-between gap-3', className)}>
      <div className="min-w-0">
        <h3 id={id} className="text-sm font-semibold text-[var(--color-ink)]">
          {title}
        </h3>
        {description ? (
          <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  )
}

type CardSkeletonProps = {
  className?: string
  label?: string
}

export function CardSkeleton({
  className,
  label = 'Loading content',
}: CardSkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-md bg-[var(--color-surface)]',
        className,
      )}
      role="status"
      aria-label={label}
    >
      <span className="sr-only">{label}</span>
    </div>
  )
}

type CardErrorProps = {
  title?: string
  description?: string
  onRetry?: () => void
  className?: string
}

export function CardError({
  title = 'Something went wrong',
  description = 'We couldn’t load this section. Please try again.',
  onRetry,
  className,
}: CardErrorProps) {
  return (
    <div className={cn('flex flex-col items-start gap-3', className)}>
      <span
        className="flex h-9 w-9 items-center justify-center rounded-md bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300"
        aria-hidden
      >
        <AlertCircle className="h-4 w-4" />
      </span>
      <div>
        <p className="text-sm font-semibold text-[var(--color-ink)]">{title}</p>
        <p className="mt-1 text-xs text-[var(--color-ink-muted)]">{description}</p>
      </div>
      {onRetry ? (
        <Button size="sm" variant="secondary" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  )
}

type CardGridProps = HTMLAttributes<HTMLDivElement>

/** Layout wrapper for card groups (animation lives on each Card). */
export function CardGrid({ children, className, ...rest }: CardGridProps) {
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  )
}
