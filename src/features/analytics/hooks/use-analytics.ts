import { useQuery } from '@tanstack/react-query'
import { fetchAnalytics } from '@/features/analytics/api/get-analytics'
import type { AnalyticsFilters } from '@/features/analytics/types'

export const analyticsKeys = {
  all: ['analytics'] as const,
  detail: (filters: AnalyticsFilters) =>
    [...analyticsKeys.all, filters] as const,
}

export function useAnalytics(filters: AnalyticsFilters) {
  return useQuery({
    queryKey: analyticsKeys.detail(filters),
    queryFn: () => fetchAnalytics(filters),
    placeholderData: (previous) => previous,
  })
}
