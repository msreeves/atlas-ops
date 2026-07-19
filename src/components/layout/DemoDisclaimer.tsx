import { APP_DEMO_DISCLAIMER } from '@/config/brand'

/** Always-on portfolio demo notice (Phase 3). */
export function DemoDisclaimer() {
  return (
    <aside
      className="border-b border-amber-500/25 bg-amber-50 px-4 py-2 text-center text-xs leading-snug text-amber-950 dark:border-amber-400/20 dark:bg-amber-950/40 dark:text-amber-50"
      role="note"
      aria-label="Demo notice"
    >
      {APP_DEMO_DISCLAIMER}
    </aside>
  )
}
