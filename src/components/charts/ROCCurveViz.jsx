import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useTheme } from '../../hooks/useTheme'

// curves: [{ name, auc, points: [[fpr, tpr], ...] }]
export default function ROCCurveViz({ curves = [] }) {
  const { colors, series } = useTheme()
  const axis = { type: 'number', domain: [0, 1], tick: { fill: colors.muted, fontSize: 15 }, axisLine: false, tickLine: false }
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart margin={{ top: 10, right: 20, bottom: 28, left: 10 }}>
        <CartesianGrid stroke={colors.line} />
        <XAxis dataKey="x" {...axis} label={{ value: 'False-positive rate', position: 'insideBottom', offset: -14, fill: colors.ink }} />
        <YAxis dataKey="y" {...axis} label={{ value: 'True-positive rate', angle: -90, position: 'insideLeft', fill: colors.ink }} />
        <Tooltip />
        <Legend />
        <Line data={[{ x: 0, y: 0 }, { x: 1, y: 1 }]} dataKey="y" stroke={colors.muted} strokeDasharray="5 5" dot={false} name="Random (0.50)" isAnimationActive={false} />
        {curves.map((c, i) => (
          <Line key={c.name} data={c.points.map(([x, y]) => ({ x, y }))} dataKey="y" name={`${c.name} (${c.auc.toFixed(2)})`} stroke={c.color || series[i]} strokeWidth={2.5} dot={false} type="stepAfter" isAnimationActive={false} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}
