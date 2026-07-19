import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ThemeMode = 'light' | 'dark'

type ThemeState = {
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
}

function applyTheme(theme: ThemeMode) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      setTheme: (theme) => {
        applyTheme(theme)
        set({ theme })
      },
      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light'
        applyTheme(next)
        set({ theme: next })
      },
    }),
    {
      name: 'atlas-ops-theme',
      onRehydrateStorage: () => (state) => {
        if (state) applyTheme(state.theme)
      },
    },
  ),
)

/** Call once at app boot so the first paint matches stored preference. */
export function initTheme() {
  const stored = localStorage.getItem('atlas-ops-theme')
  if (!stored) {
    applyTheme('light')
    return
  }
  try {
    const parsed = JSON.parse(stored) as { state?: { theme?: ThemeMode } }
    applyTheme(parsed.state?.theme === 'dark' ? 'dark' : 'light')
  } catch {
    applyTheme('light')
  }
}
