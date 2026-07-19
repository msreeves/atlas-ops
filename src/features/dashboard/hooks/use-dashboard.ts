import { useQuery } from '@tanstack/react-query'
import { fetchDashboardData } from '@/features/dashboard/api/get-dashboard'

export const dashboardQueryKey = ['dashboard'] as const

export function useDashboard() {
  return useQuery({
    queryKey: dashboardQueryKey,
    queryFn: fetchDashboardData,
  })
}
