import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { AppearanceSettingsForm } from '@/features/settings/components/AppearanceSettingsForm'
import { NotificationsSettingsForm } from '@/features/settings/components/NotificationsSettingsForm'
import { ProfileSettingsForm } from '@/features/settings/components/ProfileSettingsForm'
import { SecuritySettingsForm } from '@/features/settings/components/SecuritySettingsForm'
import { SettingsNav } from '@/features/settings/components/SettingsNav'
import {
  SETTINGS_TABS,
  SETTINGS_TAB_LABELS,
  type SettingsTab,
} from '@/features/settings/types'
import { useDocumentTitle } from '@/lib/use-document-title'

function parseTab(value: string | null): SettingsTab {
  if ((SETTINGS_TABS as readonly string[]).includes(value ?? '')) {
    return value as SettingsTab
  }
  return 'profile'
}

export function SettingsPage() {
  const [searchParams] = useSearchParams()
  const tab = parseTab(searchParams.get('tab'))
  useDocumentTitle(`${SETTINGS_TAB_LABELS[tab]} · Settings`)

  const panel = useMemo(() => {
    switch (tab) {
      case 'appearance':
        return <AppearanceSettingsForm />
      case 'notifications':
        return <NotificationsSettingsForm />
      case 'security':
        return <SecuritySettingsForm />
      case 'profile':
      default:
        return <ProfileSettingsForm />
    }
  }, [tab])

  return (
    <div className="apd-page apd-page-mid">
      <div>
        <p className="text-lg font-semibold text-[var(--color-ink)]">
          Settings
        </p>
        <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
          Manage profile, appearance, notifications, and security preferences.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[12rem_minmax(0,1fr)]">
        <Card padding="sm" className="h-fit lg:sticky lg:top-4">
          <SettingsNav active={tab} />
        </Card>

        <Card hover animate>
          <p className="mb-4 text-xs font-medium uppercase tracking-wide text-[var(--color-ink-muted)] sm:hidden">
            {SETTINGS_TAB_LABELS[tab]}
          </p>
          {panel}
        </Card>
      </div>

      <p className="text-xs text-[var(--color-ink-muted)]">
        Sections: {SETTINGS_TABS.map((item) => SETTINGS_TAB_LABELS[item]).join(' · ')}.
        Preferences are stored locally in this browser.
      </p>
    </div>
  )
}
