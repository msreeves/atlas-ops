import { Link } from 'react-router-dom'
import {
  SETTINGS_TABS,
  SETTINGS_TAB_LABELS,
  type SettingsTab,
} from '@/features/settings/types'
import { cn } from '@/lib/cn'

type SettingsNavProps = {
  active: SettingsTab
}

export function SettingsNav({ active }: SettingsNavProps) {
  return (
    <nav
      className="flex gap-1 overflow-x-auto pb-1 sm:flex-col sm:overflow-visible sm:pb-0"
      aria-label="Settings sections"
    >
      {SETTINGS_TABS.map((tab) => {
        const isActive = active === tab
        return (
          <Link
            key={tab}
            to={`/settings?tab=${tab}`}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'min-h-11 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-100'
                : 'text-[var(--color-ink-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]',
            )}
          >
            {SETTINGS_TAB_LABELS[tab]}
          </Link>
        )
      })}
    </nav>
  )
}
