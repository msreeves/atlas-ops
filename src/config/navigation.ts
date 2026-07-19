import type { LucideIcon } from 'lucide-react'
import {
  FolderKanban,
  LayoutDashboard,
  LineChart,
  Settings,
  Users,
} from 'lucide-react'
import { APP_NAME } from '@/config/brand'

export type NavItem = {
  label: string
  to: string
  icon: LucideIcon
}

/** Single source of truth for sidebar + route titles. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Projects', to: '/projects', icon: FolderKanban },
  { label: 'Team', to: '/team', icon: Users },
  { label: 'Analytics', to: '/analytics', icon: LineChart },
  { label: 'Settings', to: '/settings', icon: Settings },
]

export function getNavLabel(pathname: string): string {
  const exact = NAV_ITEMS.find((item) => item.to === pathname)
  if (exact) return exact.label
  const prefix = NAV_ITEMS.find(
    (item) => item.to !== '/' && pathname.startsWith(item.to),
  )
  return prefix?.label ?? APP_NAME
}
