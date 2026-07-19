import { useThemeStore } from '@/stores/theme-store'

export function useChartColors() {
  const theme = useThemeStore((s) => s.theme)
  const isDark = theme === 'dark'

  return {
    grid: isDark ? '#1f2937' : '#e2e8f0',
    axis: isDark ? '#94a3b8' : '#64748b',
    brand: '#0f766e',
    brandAlt: '#0284c7',
    tooltipBg: isDark ? '#111827' : '#ffffff',
    tooltipBorder: isDark ? '#1f2937' : '#e2e8f0',
  }
}
