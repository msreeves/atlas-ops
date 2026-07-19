import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartCard } from '@/components/charts/ChartCard'
import { useChartColors } from '@/components/charts/useChartColors'

export type BarPoint = {
  label: string
  value: number
}

type BarSeriesChartProps = {
  title: string
  description?: string
  data: BarPoint[]
  seriesName?: string
  ariaLabel: string
  className?: string
  heightClassName?: string
  color?: 'brand' | 'alt'
}

export function BarSeriesChart({
  title,
  description,
  data,
  seriesName = 'Value',
  ariaLabel,
  className,
  heightClassName,
  color = 'brand',
}: BarSeriesChartProps) {
  const colors = useChartColors()
  const fill = color === 'alt' ? colors.brandAlt : colors.brand

  return (
    <ChartCard
      title={title}
      description={description}
      ariaLabel={ariaLabel}
      className={className}
      heightClassName={heightClassName}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={colors.grid} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: colors.axis, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: colors.axis, fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={32}
          />
          <Tooltip
            contentStyle={{
              background: colors.tooltipBg,
              border: `1px solid ${colors.tooltipBorder}`,
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Bar
            dataKey="value"
            name={seriesName}
            fill={fill}
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
