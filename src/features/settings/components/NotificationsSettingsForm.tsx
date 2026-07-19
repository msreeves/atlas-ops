import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { FormActions, FormSection, SwitchField } from '@/components/ui/Form'
import { useSettingsStore } from '@/features/settings/store/settings-store'

export function NotificationsSettingsForm() {
  const notifications = useSettingsStore((s) => s.notifications)
  const setNotifications = useSettingsStore((s) => s.setNotifications)
  const [draft, setDraft] = useState(notifications)
  const [saved, setSaved] = useState(false)

  const dirty = JSON.stringify(draft) !== JSON.stringify(notifications)

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault()
        setNotifications(draft)
        setSaved(true)
        window.setTimeout(() => setSaved(false), 2000)
      }}
    >
      <FormSection
        title="Notifications"
        description="Control email and in-app alerts for this mock workspace."
      >
        <div className="space-y-4 rounded-lg border border-[var(--color-border)] p-4">
          <SwitchField
            label="Product updates"
            description="Release notes and feature announcements"
            checked={draft.productEmail}
            onCheckedChange={(productEmail) =>
              setDraft((current) => ({ ...current, productEmail }))
            }
          />
          <SwitchField
            label="Project alerts"
            description="Status changes, due dates, and failed runs"
            checked={draft.projectAlerts}
            onCheckedChange={(projectAlerts) =>
              setDraft((current) => ({ ...current, projectAlerts }))
            }
          />
          <SwitchField
            label="Weekly digest"
            description="A Monday summary of team activity"
            checked={draft.weeklyDigest}
            onCheckedChange={(weeklyDigest) =>
              setDraft((current) => ({ ...current, weeklyDigest }))
            }
          />
          <SwitchField
            label="Security alerts"
            description="Login and permission change notices"
            checked={draft.securityAlerts}
            onCheckedChange={(securityAlerts) =>
              setDraft((current) => ({ ...current, securityAlerts }))
            }
          />
          <SwitchField
            label="Marketing email"
            description="Occasional product education and tips"
            checked={draft.marketingEmail}
            onCheckedChange={(marketingEmail) =>
              setDraft((current) => ({ ...current, marketingEmail }))
            }
          />
        </div>
      </FormSection>

      <FormActions>
        {saved ? (
          <span className="mr-auto text-sm text-emerald-600 dark:text-emerald-400">
            Preferences saved
          </span>
        ) : null}
        <Button
          type="button"
          variant="secondary"
          disabled={!dirty}
          onClick={() => setDraft(notifications)}
        >
          Reset
        </Button>
        <Button type="submit" disabled={!dirty}>
          Save notifications
        </Button>
      </FormActions>
    </form>
  )
}
