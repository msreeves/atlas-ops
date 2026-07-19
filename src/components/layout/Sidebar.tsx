import { useEffect, useId, useRef, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { Sparkles, X } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'
import { APP_SIDEBAR_SUBTITLE, APP_SIDEBAR_TITLE, APP_VERSION } from '@/config/brand'
import { NAV_ITEMS } from '@/config/navigation'
import { cn } from '@/lib/cn'
import { useUiStore } from '@/stores/ui-store'

function SidebarNav({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean
  onNavigate?: () => void
}) {
  return (
    <nav className="flex-1 space-y-1 p-2" aria-label="Primary">
      {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          title={collapsed ? label : undefined}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
              collapsed && 'justify-center px-2',
              isActive
                ? 'bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-100'
                : 'text-[var(--color-ink-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]',
            )
          }
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden />
          {!collapsed && <span>{label}</span>}
        </NavLink>
      ))}
    </nav>
  )
}

function BrandHeader({
  collapsed,
  trailing,
}: {
  collapsed: boolean
  trailing?: ReactNode
}) {
  return (
    <div
      className={cn(
        'flex h-14 items-center gap-2 border-b border-[var(--color-border)] px-4',
        collapsed && 'justify-center px-2',
      )}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand-600 text-white">
        <Sparkles className="h-4 w-4" aria-hidden />
      </span>
      {!collapsed && (
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[var(--color-ink)]">
            {APP_SIDEBAR_TITLE}
          </p>
          <p className="truncate text-xs text-[var(--color-ink-muted)]">
            {APP_SIDEBAR_SUBTITLE}
          </p>
        </div>
      )}
      {trailing}
    </div>
  )
}

export function Sidebar() {
  const collapsed = useUiStore((s) => s.sidebarCollapsed)
  const mobileNavOpen = useUiStore((s) => s.mobileNavOpen)
  const closeMobileNav = useUiStore((s) => s.closeMobileNav)
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!mobileNavOpen) return
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMobileNav()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileNavOpen, closeMobileNav])

  return (
    <>
      {/* Desktop rail */}
      <aside
        className={cn(
          'hidden h-full flex-col border-r border-[var(--color-border)] bg-[var(--color-surface-elevated)] transition-[width] duration-200 md:flex',
          collapsed ? 'w-[72px]' : 'w-60',
        )}
      >
        <BrandHeader collapsed={collapsed} />
        <SidebarNav collapsed={collapsed} />
        {!collapsed ? (
          <p className="border-t border-[var(--color-border)] px-4 py-3 text-xs text-[var(--color-ink-muted)]">
            v{APP_VERSION}
          </p>
        ) : (
          <p
            className="border-t border-[var(--color-border)] px-2 py-3 text-center text-[10px] text-[var(--color-ink-muted)]"
            title={`v${APP_VERSION}`}
          >
            v{APP_VERSION}
          </p>
        )}
      </aside>

      {/* Mobile drawer */}
      {mobileNavOpen ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/50"
            aria-label="Close navigation"
            onClick={closeMobileNav}
          />
          <aside
            className="absolute inset-y-0 left-0 flex w-[min(100%,16rem)] flex-col border-r border-[var(--color-border)] bg-[var(--color-surface-elevated)] shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <BrandHeader
              collapsed={false}
              trailing={
                <IconButton
                  ref={closeRef}
                  label="Close navigation"
                  onClick={closeMobileNav}
                >
                  <X className="h-4 w-4" />
                </IconButton>
              }
            />
            <span id={titleId} className="sr-only">
              Main navigation
            </span>
            <SidebarNav collapsed={false} onNavigate={closeMobileNav} />
          </aside>
        </div>
      ) : null}
    </>
  )
}
