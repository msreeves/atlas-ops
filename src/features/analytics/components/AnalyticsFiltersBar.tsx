import { FieldInput, FieldSelect } from '@/components/ui/Field'
import {
  ANALYTICS_METRICS,
  ANALYTICS_PROJECTS,
  ANALYTICS_RANGES,
  METRIC_LABELS,
  PROJECT_FILTER_LABELS,
  RANGE_LABELS,
  type AnalyticsFilters,
  type AnalyticsMetricFilter,
  type AnalyticsProjectFilter,
  type AnalyticsRange,
} from '@/features/analytics/types'

type AnalyticsFiltersProps = {
  value: AnalyticsFilters
  onChange: (next: AnalyticsFilters) => void
}

export function AnalyticsFiltersBar({
  value,
  onChange,
}: AnalyticsFiltersProps) {
  const patch = (partial: Partial<AnalyticsFilters>) => {
    onChange({ ...value, ...partial })
  }

  return (
    <div className="grid gap-3 lg:grid-cols-2 xl:grid-cols-4">
      <FieldSelect
        label="Date range"
        name="range"
        value={value.range}
        onChange={(event) => {
          const range = event.target.value as AnalyticsRange
          patch({ range })
        }}
      >
        {ANALYTICS_RANGES.map((range) => (
          <option key={range} value={range}>
            {RANGE_LABELS[range]}
          </option>
        ))}
      </FieldSelect>

      <FieldSelect
        label="Metric focus"
        name="metric"
        value={value.metric}
        onChange={(event) =>
          patch({ metric: event.target.value as AnalyticsMetricFilter })
        }
      >
        {ANALYTICS_METRICS.map((metric) => (
          <option key={metric} value={metric}>
            {METRIC_LABELS[metric]}
          </option>
        ))}
      </FieldSelect>

      <FieldSelect
        label="Project"
        name="project"
        value={value.project}
        onChange={(event) =>
          patch({ project: event.target.value as AnalyticsProjectFilter })
        }
      >
        {ANALYTICS_PROJECTS.map((project) => (
          <option key={project} value={project}>
            {PROJECT_FILTER_LABELS[project]}
          </option>
        ))}
      </FieldSelect>

      <div className="grid grid-cols-2 gap-3">
        <FieldInput
          label="From"
          type="date"
          name="from"
          value={value.from}
          disabled={value.range !== 'custom'}
          onChange={(event) => patch({ from: event.target.value, range: 'custom' })}
        />
        <FieldInput
          label="To"
          type="date"
          name="to"
          value={value.to}
          disabled={value.range !== 'custom'}
          onChange={(event) => patch({ to: event.target.value, range: 'custom' })}
        />
      </div>
    </div>
  )
}
