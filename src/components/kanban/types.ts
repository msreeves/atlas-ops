export type KanbanColumnConfig = {
  id: string
  title: string
}

export type KanbanDragResult = {
  itemId: string
  fromColumnId: string
  toColumnId: string
  toIndex: number
}

export type KanbanItemsByColumn<T extends { id: string }> = Record<string, T[]>
