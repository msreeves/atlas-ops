import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  AppearanceSettings,
  NotificationSettings,
  ProfileSettings,
  SecuritySettings,
} from '@/features/settings/types'

type SettingsState = {
  profile: ProfileSettings
  appearance: AppearanceSettings
  notifications: NotificationSettings
  security: SecuritySettings
  setProfile: (profile: ProfileSettings) => void
  setAppearance: (appearance: AppearanceSettings) => void
  setNotifications: (notifications: NotificationSettings) => void
  setSecurity: (security: Partial<SecuritySettings>) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      profile: {
        name: 'Alex Morgan',
        email: 'alex.morgan@example.com',
        title: 'Platform lead',
        company: 'MSR Digital',
        bio: 'Building operator-grade tooling for delivery teams.',
      },
      appearance: {
        density: 'comfortable',
        reduceMotion: false,
      },
      notifications: {
        productEmail: true,
        projectAlerts: true,
        weeklyDigest: false,
        securityAlerts: true,
        marketingEmail: false,
      },
      security: {
        twoFactorEnabled: false,
        sessionTimeoutMinutes: 60,
        loginAlerts: true,
      },
      setProfile: (profile) => set({ profile }),
      setAppearance: (appearance) => set({ appearance }),
      setNotifications: (notifications) => set({ notifications }),
      setSecurity: (security) =>
        set((state) => ({
          security: { ...state.security, ...security },
        })),
    }),
    { name: 'atlas-ops-settings' },
  ),
)
