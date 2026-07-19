import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import { router } from '@/app/router'
import { AppearanceSync } from '@/features/settings/appearance-sync'
import { ToastHost } from '@/components/ui/ToastHost'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { queryClient } from '@/lib/query-client'

export function AppProviders() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppearanceSync />
      <ErrorBoundary name="root">
        <RouterProvider router={router} />
      </ErrorBoundary>
      <ToastHost />
    </QueryClientProvider>
  )
}
