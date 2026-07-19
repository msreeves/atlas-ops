import { useEffect } from 'react'
import { useSettingsStore } from '@/features/settings/store/settings-store'

function applyAppearance(density: 'comfortable' | 'compact', reduceMotion: boolean) {
  const root = document.documentElement
  root.dataset.density = density
  root.classList.toggle('reduce-motion', reduceMotion)
}

/** Sync appearance preferences to <html> for CSS hooks. */
export function initAppearance() {
  try {
    const raw = localStorage.getItem('atlas-ops-settings')
    if (!raw) {
      applyAppearance('comfortable', false)
      return
    }
    const parsed = JSON.parse(raw) as {
      state?: { appearance?: { density?: 'comfortable' | 'compact'; reduceMotion?: boolean } }
    }
    applyAppearance(
      parsed.state?.appearance?.density === 'compact' ? 'compact' : 'comfortable',
      Boolean(parsed.state?.appearance?.reduceMotion),
    )
  } catch {
    applyAppearance('comfortable', false)
  }
}

export function AppearanceSync() {
  const density = useSettingsStore((s) => s.appearance.density)
  const reduceMotion = useSettingsStore((s) => s.appearance.reduceMotion)

  useEffect(() => {
    applyAppearance(density, reduceMotion)
  }, [density, reduceMotion])

  return null
}
