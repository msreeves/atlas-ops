export const SETTINGS_TABS = [
  'profile',
  'appearance',
  'notifications',
  'security',
] as const

export type SettingsTab = (typeof SETTINGS_TABS)[number]

export type ProfileSettings = {
  name: string
  email: string
  title: string
  company: string
  bio: string
}

export type AppearanceSettings = {
  density: 'comfortable' | 'compact'
  reduceMotion: boolean
}

export type NotificationSettings = {
  productEmail: boolean
  projectAlerts: boolean
  weeklyDigest: boolean
  securityAlerts: boolean
  marketingEmail: boolean
}

export type SecuritySettings = {
  twoFactorEnabled: boolean
  sessionTimeoutMinutes: number
  loginAlerts: boolean
}

export const SETTINGS_TAB_LABELS: Record<SettingsTab, string> = {
  profile: 'Profile',
  appearance: 'Appearance',
  notifications: 'Notifications',
  security: 'Security',
}
