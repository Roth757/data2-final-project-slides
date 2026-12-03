import { useTheme } from '../../hooks/useTheme'
import SvgFrame from './SvgFrame'

/**
 * Horizontal forecast interval.
 * bands: [{ label, low, high }] (outer first), point: { label, value }, marker: { label, value }
 */
export default function IntervalViz({ bands = [], point, marker, domain, format = (v) => v }) {
  const { colors } = useTheme()
  const W = 800, H = 260, L = 30, R = 30
  const all = [...bands.flatMap((b) => [b.low, b.high]), point?.value, marker?.value].filter((v) => v != null)
  const [lo, hi] = domain || [Math.min(...all) * 0.98, Math.max(...all) * 1.02]
  const x = (v) => L + ((v - lo) / (hi - lo)) * (W - L - R)
  const cy = 130
  return (
    <SvgFrame width={W} height={H}>
      {bands.map((b, i) => {
        const h = 70 - i * 26
        return (
          <g key={b.label}>
            <rect x={x(b.low)} y={cy - h / 2} width={x(b.high) - x(b.low)} height={h} rx="10" fill={colors.accent} fillOpacity={0.18 + i * 0.22} />
            <text x={x(b.low)} y={cy + 35 + 18 + i * 22} textAnchor="middle" fontSize="15" fill={colors.muted}>{format(b.low)}</text>
            <text x={x(b.high)} y={cy + 35 + 18 + i * 22} textAnchor="middle" fontSize="15" fill={colors.muted}>{format(b.high)}</text>
            <text x={x(b.high) + 8} y={cy - h / 2 - 6} fontSize="14" fill={colors.muted}>{b.label}</text>
          </g>
        )
      })}
      {marker && (
        <g>
          <line x1={x(marker.value)} x2={x(marker.value)} y1={40} y2={cy + 40} stroke={colors.ink} strokeDasharray="5 4" strokeWidth="2" />
          <text x={x(marker.value) - 8} y={32} textAnchor="end" fontSize="16" fill={colors.ink}>{marker.label}: {format(marker.value)}</text>
        </g>
      )}
      {point && (
        <g>
          <circle cx={x(point.value)} cy={cy} r="10" fill={colors.accent} stroke={colors.surface} strokeWidth="3" />
          <text x={x(point.value) + 8} y={32} fontSize="16" fontWeight="700" fill={colors.accent}>{point.label}: {format(point.value)}</text>
        </g>
      )}
    </SvgFrame>
  )
}
