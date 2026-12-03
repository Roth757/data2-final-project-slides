import { CartesianGrid, ReferenceLine, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, Legend } from 'recharts'
import { useTheme } from '../../hooks/useTheme'

// groups: [{ name, points: [{x, y}] }], xLabel, yLabel, refX, refY
export default function ScatterViz({ groups = [], xLabel, yLabel, refX, refY }) {
  const { colors, series } = useTheme()
  const axis = { tick: { fill: colors.muted, fontSize: 15 }, axisLine: false, tickLine: false }
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 16, right: 24, bottom: 28, left: 16 }}>
        <CartesianGrid stroke={colors.line} />
        <XAxis type="number" dataKey="x" name={xLabel} {...axis} label={{ value: xLabel, position: 'insideBottom', offset: -14, fill: colors.ink, fontSize: 16 }} />
        <YAxis type="number" dataKey="y" name={yLabel} {...axis} label={{ value: yLabel, angle: -90, position: 'insideLeft', fill: colors.ink, fontSize: 16 }} />
        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
        {groups.length > 1 && <Legend />}
        {refX != null && <ReferenceLine x={refX} stroke={colors.down} strokeWidth={2} />}
        {refY != null && <ReferenceLine y={refY} stroke={colors.muted} />}
        {groups.map((g, i) => (
          <Scatter key={g.name} name={g.name} data={g.points} fill={g.color || series[i]} fillOpacity={0.75} isAnimationActive={false} />
        ))}
      </ScatterChart>
    </ResponsiveContainer>
  )
}
