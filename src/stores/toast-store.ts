import { create } from 'zustand'

export type ToastTone = 'error' | 'success' | 'info'

export type ToastItem = {
  id: string
  message: string
  tone: ToastTone
}

type ToastState = {
  items: ToastItem[]
  push: (message: string, tone?: ToastTone) => void
  dismiss: (id: string) => void
}

let toastSeq = 0

export const useToastStore = create<ToastState>((set) => ({
  items: [],
  push: (message, tone = 'info') => {
    const id = `toast-${++toastSeq}`
    set((state) => ({
      items: [...state.items.slice(-4), { id, message, tone }],
    }))
    window.setTimeout(() => {
      set((state) => ({
        items: state.items.filter((item) => item.id !== id),
      }))
    }, 4200)
  },
  dismiss: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),
}))

export function toast(message: string, tone: ToastTone = 'info') {
  useToastStore.getState().push(message, tone)
}
