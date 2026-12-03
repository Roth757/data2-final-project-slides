import { useTheme } from '../../hooks/useTheme'
import SvgFrame from './SvgFrame'

// rows: [{ label, estimate, low, high, p }]; reference line at `reference` (1 for odds ratios); log scale
export default function ForestPlotViz({ rows, reference: refValue = 1, log = true, domain = [0.3, 3], alpha = 0.05, ticks = [0.5, 1, 2] }) {
  const { colors } = useTheme()
  const W = 800, H = 40 + rows.length * 36 + 40, L = 190, R = 110
  const f = log ? Math.log : (v) => v
  const x = (v) => L + ((f(v) - f(domain[0])) / (f(domain[1]) - f(domain[0]))) * (W - L - R)
  return (
    <SvgFrame width={W} height={H}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={24} y2={H - 36} stroke={t === refValue ? colors.ink : colors.line} strokeDasharray={t === refValue ? '5 4' : ''} />
          <text x={x(t)} y={H - 14} textAnchor="middle" fontSize="15" fill={colors.muted}>{t}</text>
        </g>
      ))}
      <text x={W - R + 14} y={16} fontSize="14" fill={colors.muted}>p-value</text>
      {rows.map((r, i) => {
        const cy = 40 + i * 36
        const sig = r.p < alpha
        const c = sig ? (r.estimate > refValue ? colors.up : colors.down) : colors.muted
        return (
          <g key={r.label}>
            <text x={L - 14} y={cy} textAnchor="end" dominantBaseline="middle" fontSize="17" fontWeight={sig ? 700 : 400} fill={sig ? colors.ink : colors.muted} fontFamily="ui-monospace, monospace">{r.label}</text>
            <line x1={x(Math.max(r.low, domain[0]))} x2={x(Math.min(r.high, domain[1]))} y1={cy} y2={cy} stroke={c} strokeWidth="2.5" />
            <circle cx={x(r.estimate)} cy={cy} r={sig ? 8 : 6} fill={c} />
            <text x={W - R + 14} y={cy} dominantBaseline="middle" fontSize="16" fontWeight={sig ? 700 : 400} fill={sig ? colors.ink : colors.muted}>{r.p.toFixed(2)}</text>
          </g>
        )
      })}
    </SvgFrame>
  )
}
