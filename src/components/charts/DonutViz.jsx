import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { useTheme } from '../../hooks/useTheme'

// data: [{ label, value, color? }], centerLabel, centerValue, donut (default true)
export default function DonutViz({ data, centerValue, centerLabel, donut = true }) {
  const { colors, series } = useTheme()
  const resolve = (c) => (c && colors[c]) || c
  return (
    <div className="relative h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="label" innerRadius={donut ? '58%' : 0} outerRadius="85%" paddingAngle={2} stroke="none" isAnimationActive={false}
            label={({ value, percent }) => `${value} (${Math.round(percent * 100)}%)`} labelLine={false}>
            {data.map((d, i) => <Cell key={d.label} fill={resolve(d.color) || series[i]} />)}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" wrapperStyle={{ fontSize: 17, color: colors.ink }} />
        </PieChart>
      </ResponsiveContainer>
      {donut && centerValue && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-8">
          <div className="num text-5xl font-semibold text-ink">{centerValue}</div>
          <div className="text-base text-muted">{centerLabel}</div>
        </div>
      )}
    </div>
  )
}
