import { X } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'
import { cn } from '@/lib/cn'
import { useToastStore } from '@/stores/toast-store'

const toneClasses = {
  error:
    'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/80 dark:text-rose-100',
  success:
    'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-100',
  info: 'border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-ink)]',
} as const

export function ToastHost() {
  const items = useToastStore((s) => s.items)
  const dismiss = useToastStore((s) => s.dismiss)

  if (items.length === 0) return null

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex flex-col items-center gap-2 p-4 sm:items-end"
      aria-live="polite"
      aria-relevant="additions"
    >
      {items.map((item) => (
        <div
          key={item.id}
          role={item.tone === 'error' ? 'alert' : 'status'}
          className={cn(
            'pointer-events-auto flex w-full max-w-sm items-start gap-2 rounded-lg border px-3 py-2.5 shadow-lg',
            toneClasses[item.tone],
          )}
        >
          <p className="min-w-0 flex-1 text-sm leading-snug">{item.message}</p>
          <IconButton
            label="Dismiss notification"
            className="shrink-0"
            onClick={() => dismiss(item.id)}
          >
            <X className="h-4 w-4" />
          </IconButton>
        </div>
      ))}
    </div>
  )
}
