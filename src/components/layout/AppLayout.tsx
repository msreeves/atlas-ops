import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { DemoDisclaimer } from '@/components/layout/DemoDisclaimer'
import { Sidebar } from '@/components/layout/Sidebar'
import { TopBar } from '@/components/layout/TopBar'
import { getNavLabel } from '@/config/navigation'
import { useDocumentTitle } from '@/lib/use-document-title'
import { useUiStore } from '@/stores/ui-store'

export function AppLayout() {
  const { pathname } = useLocation()
  const mobileNavOpen = useUiStore((s) => s.mobileNavOpen)
  const closeMobileNav = useUiStore((s) => s.closeMobileNav)

  const titleOwner =
    /^\/projects\/[^/]+/.test(pathname) ||
    /^\/team\/[^/]+/.test(pathname) ||
    pathname.startsWith('/settings')
      ? null
      : getNavLabel(pathname)

  useDocumentTitle(titleOwner)

  useEffect(() => {
    closeMobileNav()
  }, [pathname, closeMobileNav])

  useEffect(() => {
    if (!mobileNavOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [mobileNavOpen])

  return (
    <div className="flex h-full min-h-0 bg-[var(--color-surface)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-brand-600 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
      >
        Skip to main content
      </a>

      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <DemoDisclaimer />
        <TopBar />
        <main
          id="main-content"
          tabIndex={-1}
          className="apd-main min-h-0 flex-1 overflow-auto outline-none"
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
