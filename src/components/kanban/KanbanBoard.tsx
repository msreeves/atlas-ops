import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable'
import { motion, useReducedMotion } from 'framer-motion'
import { KanbanColumn } from '@/components/kanban/KanbanColumn'
import type {
  KanbanColumnConfig,
  KanbanDragResult,
  KanbanItemsByColumn,
} from '@/components/kanban/types'
import { findContainer, moveItem } from '@/components/kanban/utils'
import { cn } from '@/lib/cn'
import { useSettingsStore } from '@/features/settings/store/settings-store'

type KanbanBoardProps<T extends { id: string }> = {
  columns: KanbanColumnConfig[]
  itemsByColumn: KanbanItemsByColumn<T>
  /** Called when a drag finishes and the board layout changed. Reject to rollback. */
  onDragEndCommit: (
    next: KanbanItemsByColumn<T>,
    result: KanbanDragResult,
  ) => void | Promise<void>
  renderCard: (item: T) => ReactNode
  renderOverlay?: (item: T) => ReactNode
  className?: string
}

export function KanbanBoard<T extends { id: string }>({
  columns,
  itemsByColumn,
  onDragEndCommit,
  renderCard,
  renderOverlay,
  className,
}: KanbanBoardProps<T>) {
  const [items, setItems] = useState(itemsByColumn)
  const [activeId, setActiveId] = useState<string | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const settingsReduceMotion = useSettingsStore(
    (s) => s.appearance.reduceMotion,
  )
  const shouldAnimate = !prefersReducedMotion && !settingsReduceMotion

  useEffect(() => {
    setItems(itemsByColumn)
  }, [itemsByColumn])

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const activeItem = useMemo(() => {
    if (!activeId) return null
    for (const columnId of Object.keys(items)) {
      const found = items[columnId]?.find((item) => item.id === activeId)
      if (found) return found
    }
    return null
  }, [activeId, items])

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id))
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    if (!over) return

    const activeContainer = findContainer(items, String(active.id))
    const overContainer = findContainer(items, String(over.id))
    if (!activeContainer || !overContainer || activeContainer === overContainer) {
      return
    }

    setItems((current) => {
      const overItems = current[overContainer]
      const overIndex = overItems.findIndex((item) => item.id === over.id)

      let newIndex: number
      if (over.id in current) {
        newIndex = overItems.length + 1
      } else {
        const isBelowOverItem =
          active.rect.current.translated &&
          active.rect.current.translated.top >
            over.rect.top + over.rect.height
        const modifier = isBelowOverItem ? 1 : 0
        newIndex = overIndex >= 0 ? overIndex + modifier : overItems.length + 1
      }

      return moveItem(current, String(active.id), overContainer, newIndex)
    })
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event
    setActiveId(null)
    if (!over) {
      setItems(itemsByColumn)
      return
    }

    const fromColumnId = findContainer(itemsByColumn, String(active.id))
    const toColumnId = findContainer(items, String(over.id))
    if (!fromColumnId || !toColumnId) {
      setItems(itemsByColumn)
      return
    }

    let next = items
    let toIndex = items[toColumnId].findIndex((item) => item.id === over.id)

    if (fromColumnId === toColumnId) {
      const activeIndex = items[fromColumnId].findIndex(
        (item) => item.id === active.id,
      )
      if (activeIndex < 0 || toIndex < 0 || activeIndex === toIndex) return
      next = {
        ...items,
        [fromColumnId]: arrayMove(items[fromColumnId], activeIndex, toIndex),
      }
      setItems(next)
      try {
        await onDragEndCommit(next, {
          itemId: String(active.id),
          fromColumnId,
          toColumnId,
          toIndex,
        })
      } catch {
        setItems(itemsByColumn)
      }
      return
    }

    if (toIndex < 0) {
      toIndex = items[toColumnId].length
    }

    next = items
    setItems(next)
    try {
      await onDragEndCommit(next, {
        itemId: String(active.id),
        fromColumnId,
        toColumnId,
        toIndex,
      })
    } catch {
      setItems(itemsByColumn)
    }
  }

  const board = (
    <div
      className={cn(
        '-mx-2 flex gap-3 overflow-x-auto px-2 pb-2 snap-x snap-mandatory',
        'md:mx-0 md:snap-none',
        className,
      )}
      role="list"
      aria-label="Kanban board"
    >
      {columns.map((column) => (
        <div key={column.id} className="snap-start" role="listitem">
          <KanbanColumn
            column={column}
            items={items[column.id] ?? []}
            renderCard={renderCard}
          />
        </div>
      ))}
    </div>
  )

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={(event) => {
        void handleDragEnd(event)
      }}
      onDragCancel={() => {
        setActiveId(null)
        setItems(itemsByColumn)
      }}
    >
      {shouldAnimate ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {board}
        </motion.div>
      ) : (
        board
      )}

      <DragOverlay
        dropAnimation={
          shouldAnimate
            ? { duration: 200, easing: 'ease' }
            : { duration: 0 }
        }
      >
        {activeItem ? (
          <div className="w-[min(100%,18.5rem)] rotate-1 scale-[1.02] opacity-95 shadow-xl sm:w-72">
            {renderOverlay ? renderOverlay(activeItem) : renderCard(activeItem)}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
