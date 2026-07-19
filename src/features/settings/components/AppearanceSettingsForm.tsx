import { FormSection, RadioCard, SwitchField } from '@/components/ui/Form'
import { useSettingsStore } from '@/features/settings/store/settings-store'
import { useThemeStore, type ThemeMode } from '@/stores/theme-store'

export function AppearanceSettingsForm() {
  const theme = useThemeStore((s) => s.theme)
  const setTheme = useThemeStore((s) => s.setTheme)
  const appearance = useSettingsStore((s) => s.appearance)
  const setAppearance = useSettingsStore((s) => s.setAppearance)

  return (
    <div className="space-y-8">
      <FormSection
        title="Theme"
        description="Choose how the dashboard looks. Synced with the top-bar theme toggle."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <RadioCard
            name="theme"
            value="light"
            checked={theme === 'light'}
            label="Light"
            description="Bright surfaces for daytime use"
            onChange={(value) => setTheme(value as ThemeMode)}
          />
          <RadioCard
            name="theme"
            value="dark"
            checked={theme === 'dark'}
            label="Dark"
            description="Lower glare for low-light environments"
            onChange={(value) => setTheme(value as ThemeMode)}
          />
        </div>
      </FormSection>

      <FormSection
        title="Layout"
        description="Adjust density and motion preferences for this device."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <RadioCard
            name="density"
            value="comfortable"
            checked={appearance.density === 'comfortable'}
            label="Comfortable"
            description="More spacing between controls"
            onChange={() =>
              setAppearance({ ...appearance, density: 'comfortable' })
            }
          />
          <RadioCard
            name="density"
            value="compact"
            checked={appearance.density === 'compact'}
            label="Compact"
            description="Tighter layout for dense workflows"
            onChange={() =>
              setAppearance({ ...appearance, density: 'compact' })
            }
          />
        </div>
        <SwitchField
          label="Reduce motion"
          description="Prefer simpler transitions when available"
          checked={appearance.reduceMotion}
          onCheckedChange={(reduceMotion) =>
            setAppearance({ ...appearance, reduceMotion })
          }
        />
      </FormSection>
    </div>
  )
}
