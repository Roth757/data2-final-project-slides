import { useTheme } from '../../hooks/useTheme'
import SvgFrame from './SvgFrame'
import { fiveNumber, kde, niceTicks, scaleLinear } from './stats'

// groups: [{ label, values }]
export default function ViolinViz({ groups = [], valueFormat = (v) => v }) {
  const { colors, series } = useTheme()
  const W = 800, H = 450, L = 70, R = 20, T = 20, B = 50
  const dens = groups.map((g) => ({ label: g.label, curve: kde(g.values), box: fiveNumber(g.values) }))
  const lo = Math.min(...dens.map((d) => d.curve[0][0]))
  const hi = Math.max(...dens.map((d) => d.curve[d.curve.length - 1][0]))
  const ticks = niceTicks(lo, hi)
  const y = scaleLinear(ticks[0], ticks[ticks.length - 1], H - B, T)
  const bw = (W - L - R) / dens.length
  const maxD = Math.max(...dens.flatMap((d) => d.curve.map((p) => p[1])))
  return (
    <SvgFrame width={W} height={H}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={colors.line} />
          <text x={L - 10} y={y(t)} textAnchor="end" dominantBaseline="middle" fontSize="14" fill={colors.muted}>{valueFormat(t)}</text>
        </g>
      ))}
      {dens.map((d, i) => {
        const cx = L + bw * (i + 0.5)
        const half = Math.min(bw * 0.42, 110)
        const xs = (v) => (v / maxD) * half
        const right = d.curve.map(([v, p]) => `${cx + xs(p)},${y(v)}`)
        const left = [...d.curve].reverse().map(([v, p]) => `${cx - xs(p)},${y(v)}`)
        const c = series[i % series.length]
        return (
          <g key={d.label}>
            <polygon points={[...right, ...left].join(' ')} fill={c} fillOpacity="0.3" stroke={c} strokeWidth="2" />
            <line x1={cx} x2={cx} y1={y(d.box.q1)} y2={y(d.box.q3)} stroke={colors.ink} strokeWidth="6" strokeLinecap="round" />
            <circle cx={cx} cy={y(d.box.median)} r="5" fill={colors.surface} stroke={colors.ink} strokeWidth="2" />
            <text x={cx} y={H - B + 28} textAnchor="middle" fontSize="16" fill={colors.ink}>{d.label}</text>
          </g>
        )
      })}
    </SvgFrame>
  )
}
