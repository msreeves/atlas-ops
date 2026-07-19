import type { KanbanItemsByColumn } from '@/components/kanban/types'

export function findContainer<T extends { id: string }>(
  itemsByColumn: KanbanItemsByColumn<T>,
  id: string,
): string | undefined {
  if (id in itemsByColumn) return id
  return Object.keys(itemsByColumn).find((columnId) =>
    itemsByColumn[columnId].some((item) => item.id === id),
  )
}

export function moveItem<T extends { id: string }>(
  itemsByColumn: KanbanItemsByColumn<T>,
  itemId: string,
  toColumnId: string,
  toIndex: number,
): KanbanItemsByColumn<T> {
  const fromColumnId = findContainer(itemsByColumn, itemId)
  if (!fromColumnId) return itemsByColumn

  const fromItems = [...itemsByColumn[fromColumnId]]
  const itemIndex = fromItems.findIndex((item) => item.id === itemId)
  if (itemIndex === -1) return itemsByColumn

  const [item] = fromItems.splice(itemIndex, 1)
  const next = { ...itemsByColumn, [fromColumnId]: fromItems }

  if (fromColumnId === toColumnId) {
    const reordered = [...fromItems]
    reordered.splice(toIndex, 0, item)
    return { ...next, [toColumnId]: reordered }
  }

  const toItems = [...(itemsByColumn[toColumnId] ?? [])]
  toItems.splice(toIndex, 0, item)
  return { ...next, [toColumnId]: toItems }
}
