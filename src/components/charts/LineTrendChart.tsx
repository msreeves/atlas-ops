import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartCard } from '@/components/charts/ChartCard'
import { useChartColors } from '@/components/charts/useChartColors'

export type MultiSeriesPoint = {
  label: string
  [seriesKey: string]: string | number
}

type LineTrendChartProps = {
  title: string
  description?: string
  data: MultiSeriesPoint[]
  series: Array<{ key: string; name: string; color?: 'brand' | 'alt' }>
  ariaLabel: string
  className?: string
  heightClassName?: string
}

export function LineTrendChart({
  title,
  description,
  data,
  series,
  ariaLabel,
  className,
  heightClassName,
}: LineTrendChartProps) {
  const colors = useChartColors()

  return (
    <ChartCard
      title={title}
      description={description}
      ariaLabel={ariaLabel}
      className={className}
      heightClassName={heightClassName}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={colors.grid} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: colors.axis, fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: colors.axis, fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <Tooltip
            contentStyle={{
              background: colors.tooltipBg,
              border: `1px solid ${colors.tooltipBorder}`,
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          {series.map((item) => (
            <Line
              key={item.key}
              type="monotone"
              dataKey={item.key}
              name={item.name}
              stroke={item.color === 'alt' ? colors.brandAlt : colors.brand}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
