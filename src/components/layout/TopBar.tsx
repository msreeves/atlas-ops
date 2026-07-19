import { useLocation } from 'react-router-dom'
import { Menu, Moon, PanelLeftClose, PanelLeftOpen, Sun } from 'lucide-react'
import { getNavLabel } from '@/config/navigation'
import { IconButton } from '@/components/ui/IconButton'
import { useThemeStore } from '@/stores/theme-store'
import { useUiStore } from '@/stores/ui-store'

export function TopBar() {
  const { pathname } = useLocation()
  const title = getNavLabel(pathname)
  const collapsed = useUiStore((s) => s.sidebarCollapsed)
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)
  const toggleMobileNav = useUiStore((s) => s.toggleMobileNav)
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)

  return (
    <header className="flex h-14 items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4">
      <div className="flex min-w-0 items-center gap-1">
        <IconButton
          className="md:hidden"
          label="Open navigation"
          onClick={toggleMobileNav}
        >
          <Menu className="h-4 w-4" />
        </IconButton>
        <IconButton
          className="hidden md:inline-flex"
          label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={toggleSidebar}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </IconButton>
        <h1 className="truncate text-base font-semibold text-[var(--color-ink)]">
          {title}
        </h1>
      </div>

      <IconButton
        label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        onClick={toggleTheme}
      >
        {theme === 'light' ? (
          <Moon className="h-4 w-4" />
        ) : (
          <Sun className="h-4 w-4" />
        )}
      </IconButton>
    </header>
  )
}
