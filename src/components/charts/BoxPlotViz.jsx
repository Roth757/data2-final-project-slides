import { useTheme } from '../../hooks/useTheme'
import SvgFrame from './SvgFrame'
import { fiveNumber, niceTicks, scaleLinear } from './stats'

// groups: [{ label, values }] or [{ label, min, q1, median, q3, max }]
export default function BoxPlotViz({ groups = [], valueFormat = (v) => v }) {
  const { colors, series } = useTheme()
  const W = 800, H = 450, L = 70, R = 20, T = 20, B = 50
  const stats = groups.map((g) => ({ label: g.label, ...(g.values ? fiveNumber(g.values) : g) }))
  const lo = Math.min(...stats.map((s) => s.min))
  const hi = Math.max(...stats.map((s) => s.max))
  const ticks = niceTicks(lo, hi)
  const y = scaleLinear(ticks[0], ticks[ticks.length - 1], H - B, T)
  const bw = (W - L - R) / stats.length
  return (
    <SvgFrame width={W} height={H}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={colors.line} />
          <text x={L - 10} y={y(t)} textAnchor="end" dominantBaseline="middle" fontSize="14" fill={colors.muted}>{valueFormat(t)}</text>
        </g>
      ))}
      {stats.map((s, i) => {
        const cx = L + bw * (i + 0.5)
        const w = Math.min(bw * 0.5, 90)
        const c = series[i % series.length]
        return (
          <g key={s.label}>
            <line x1={cx} x2={cx} y1={y(s.min)} y2={y(s.max)} stroke={colors.ink} />
            <rect x={cx - w / 2} y={y(s.q3)} width={w} height={y(s.q1) - y(s.q3)} fill={c} fillOpacity="0.25" stroke={c} strokeWidth="2" rx="4" />
            <line x1={cx - w / 2} x2={cx + w / 2} y1={y(s.median)} y2={y(s.median)} stroke={c} strokeWidth="3" />
            <text x={cx} y={H - B + 28} textAnchor="middle" fontSize="16" fill={colors.ink}>{s.label}</text>
          </g>
        )
      })}
    </SvgFrame>
  )
}
