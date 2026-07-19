import type { DashboardData } from '@/features/dashboard/types'
import { delay } from '@/lib/mock-api'

export const dashboardMock: DashboardData = {
  kpis: [
    {
      id: 'active-projects',
      label: 'Active projects',
      value: '24',
      change: '+3',
      trend: 'up',
      hint: 'vs last week',
    },
    {
      id: 'tokens-used',
      label: 'Tokens used',
      value: '1.2M',
      change: '+12%',
      trend: 'up',
      hint: 'vs last week',
    },
    {
      id: 'success-rate',
      label: 'Success rate',
      value: '96.4%',
      change: '+1.2%',
      trend: 'up',
      hint: 'vs last week',
    },
    {
      id: 'avg-latency',
      label: 'Avg latency',
      value: '820ms',
      change: '-40ms',
      trend: 'down',
      hint: 'faster vs last week',
    },
  ],
  weeklyActivity: [
    { label: 'Mon', value: 42 },
    { label: 'Tue', value: 58 },
    { label: 'Wed', value: 51 },
    { label: 'Thu', value: 73 },
    { label: 'Fri', value: 66 },
    { label: 'Sat', value: 38 },
    { label: 'Sun', value: 29 },
  ],
  statusBreakdown: [
    { name: 'Running', value: 12 },
    { name: 'Queued', value: 5 },
    { name: 'Completed', value: 31 },
    { name: 'Failed', value: 2 },
  ],
  activity: [
    {
      id: 'a1',
      title: 'Model fine-tune completed',
      detail: 'Support chatbot v3 finished training on customer Q&A set.',
      time: '12m ago',
      type: 'success',
    },
    {
      id: 'a2',
      title: 'New project created',
      detail: '“Content summarizer” was added to the workspace.',
      time: '41m ago',
      type: 'info',
    },
    {
      id: 'a3',
      title: 'Quota warning',
      detail: 'Image generation workspace reached 80% of monthly quota.',
      time: '2h ago',
      type: 'warning',
    },
    {
      id: 'a4',
      title: 'Pipeline deployed',
      detail: 'RAG indexer deployed to staging with zero downtime.',
      time: '4h ago',
      type: 'success',
    },
    {
      id: 'a5',
      title: 'Review requested',
      detail: 'Prompt library changes need approval before publish.',
      time: 'Yesterday',
      type: 'info',
    },
  ],
  quickActions: [
    {
      id: 'new-project',
      label: 'New project',
      description: 'Spin up a tracked workflow',
      to: '/projects',
    },
    {
      id: 'view-analytics',
      label: 'View analytics',
      description: 'Open usage and latency trends',
      to: '/analytics',
    },
    {
      id: 'open-settings',
      label: 'Workspace settings',
      description: 'Manage quotas and defaults',
      to: '/settings',
    },
  ],
}

/** Simulates a network fetch so TanStack Query wiring is real. */
export async function fetchDashboardData(): Promise<DashboardData> {
  await delay(350)
  return dashboardMock
}
