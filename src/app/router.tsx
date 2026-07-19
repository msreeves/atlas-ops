import { createBrowserRouter } from 'react-router-dom'
import { lazyRoute } from '@/app/lazy-route'
import { AppLayout } from '@/components/layout/AppLayout'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { RouteErrorPage } from '@/components/ui/RouteErrorPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

const ProjectsPage = lazyRoute(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
)
const ProjectDetailPage = lazyRoute(() =>
  import('@/pages/ProjectDetailPage').then((m) => ({
    default: m.ProjectDetailPage,
  })),
)
const TeamPage = lazyRoute(() =>
  import('@/pages/TeamPage').then((m) => ({ default: m.TeamPage })),
)
const TeamMemberPage = lazyRoute(() =>
  import('@/pages/TeamMemberPage').then((m) => ({ default: m.TeamMemberPage })),
)
const AnalyticsPage = lazyRoute(() =>
  import('@/pages/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage })),
)
const SettingsPage = lazyRoute(() =>
  import('@/pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
)

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: (
        <ErrorBoundary name="app-layout">
          <AppLayout />
        </ErrorBoundary>
      ),
      errorElement: <RouteErrorPage />,
      children: [
        { index: true, element: <DashboardPage /> },
        { path: 'projects', element: <ProjectsPage /> },
        { path: 'projects/:projectId', element: <ProjectDetailPage /> },
        { path: 'team', element: <TeamPage /> },
        { path: 'team/:memberId', element: <TeamMemberPage /> },
        { path: 'analytics', element: <AnalyticsPage /> },
        { path: 'settings', element: <SettingsPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || undefined },
)
