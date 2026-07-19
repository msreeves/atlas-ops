import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type KanbanCardShellProps<T extends { id: string }> = {
  item: T
  children: ReactNode
  className?: string
  /** Accessible name for the drag handle. */
  dragLabel?: string
}

export function KanbanCardShell<T extends { id: string }>({
  item,
  children,
  className,
  dragLabel = 'Drag to reorder',
}: KanbanCardShellProps<T>) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] shadow-sm',
        'transition-shadow duration-200',
        isDragging && 'z-10 opacity-90 shadow-lg ring-2 ring-brand-500/40',
        className,
      )}
    >
      <div className="flex items-start gap-1">
        <button
          type="button"
          ref={setActivatorNodeRef}
          className={cn(
            'mt-2 ml-1 inline-flex h-9 w-9 shrink-0 cursor-grab items-center justify-center rounded-md',
            'text-[var(--color-ink-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
            'active:cursor-grabbing touch-none',
          )}
          aria-label={dragLabel}
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" aria-hidden />
        </button>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}
