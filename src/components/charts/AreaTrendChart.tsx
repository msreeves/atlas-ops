import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartCard } from '@/components/charts/ChartCard'
import { useChartColors } from '@/components/charts/useChartColors'

export type TrendPoint = {
  label: string
  value: number
}

type AreaTrendChartProps = {
  title: string
  description?: string
  data: TrendPoint[]
  dataKey?: string
  seriesName?: string
  ariaLabel: string
  className?: string
  heightClassName?: string
  gradientId?: string
}

export function AreaTrendChart({
  title,
  description,
  data,
  dataKey = 'value',
  seriesName = 'Value',
  ariaLabel,
  className,
  heightClassName,
  gradientId = 'areaTrendFill',
}: AreaTrendChartProps) {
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
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colors.brand} stopOpacity={0.35} />
              <stop offset="100%" stopColor={colors.brand} stopOpacity={0} />
            </linearGradient>
          </defs>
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
          <Area
            type="monotone"
            dataKey={dataKey}
            name={seriesName}
            stroke={colors.brand}
            fill={`url(#${gradientId})`}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
