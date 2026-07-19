import { useDroppable } from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import type { KanbanColumnConfig } from '@/components/kanban/types'

type KanbanColumnProps<T extends { id: string }> = {
  column: KanbanColumnConfig
  items: T[]
  renderCard: (item: T) => ReactNode
}

export function KanbanColumn<T extends { id: string }>({
  column,
  items,
  renderCard,
}: KanbanColumnProps<T>) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <section
      className={cn(
        'flex w-[min(100%,18.5rem)] shrink-0 flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] sm:w-72',
        isOver && 'border-brand-500/50 ring-2 ring-brand-500/20',
      )}
      aria-label={`${column.title} column`}
    >
      <header className="flex items-center justify-between gap-2 border-b border-[var(--color-border)] px-3 py-3">
        <h3 className="text-sm font-semibold text-[var(--color-ink)]">
          {column.title}
        </h3>
        <span className="rounded-md bg-[var(--color-surface-elevated)] px-2 py-0.5 text-xs font-medium tabular-nums text-[var(--color-ink-muted)]">
          {items.length}
        </span>
      </header>

      <div
        ref={setNodeRef}
        className="flex min-h-40 flex-1 flex-col gap-2 overflow-y-auto p-2"
      >
        <SortableContext
          items={items.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          {items.map((item) => (
            <div key={item.id}>{renderCard(item)}</div>
          ))}
        </SortableContext>
        {items.length === 0 ? (
          <p className="rounded-md border border-dashed border-[var(--color-border)] px-3 py-6 text-center text-xs text-[var(--color-ink-muted)]">
            Drop cards here
          </p>
        ) : null}
      </div>
    </section>
  )
}
