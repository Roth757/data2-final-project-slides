import { useTheme } from '../../hooks/useTheme'
import SvgFrame from './SvgFrame'

const mix = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [A, B] = [p(a), p(b)]
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`
}

/**
 * matrix: number[][], xLabels, yLabels
 * scale: 'sequential' | 'diverging'; domain: [min, max] (diverging centres on 0)
 */
export default function HeatmapViz({ matrix, xLabels, yLabels, scale = 'sequential', domain, format = (v) => v, xTitle, yTitle, cellFont = 26 }) {
  const { colors } = useTheme()
  const flat = matrix.flat()
  const [lo, hi] = domain || [Math.min(...flat), Math.max(...flat)]
  const color = (v) => {
    if (scale === 'diverging') {
      const m = Math.max(Math.abs(lo), Math.abs(hi))
      return v >= 0 ? mix(colors.surface, colors.down, v / m) : mix(colors.surface, colors.accent2, -v / m)
    }
    return mix(colors.surface, colors.accent, (v - lo) / (hi - lo || 1))
  }
  const strength = (v) => (scale === 'diverging' ? Math.abs(v) / Math.max(Math.abs(lo), Math.abs(hi)) : (v - lo) / (hi - lo || 1))
  const L = 150, T = 20, B = 70, R = 20
  const W = 800, H = 500
  const cw = (W - L - R) / xLabels.length
  const ch = (H - T - B) / yLabels.length
  return (
    <SvgFrame width={W} height={H}>
      {matrix.map((row, r) =>
        row.map((v, c) => (
          <g key={`${r}-${c}`}>
            <rect x={L + c * cw + 2} y={T + r * ch + 2} width={cw - 4} height={ch - 4} rx="10" fill={color(v)} stroke={colors.line} />
            <text x={L + c * cw + cw / 2} y={T + r * ch + ch / 2} textAnchor="middle" dominantBaseline="middle" fontSize={cellFont} fontWeight="600" fill={strength(v) > 0.6 ? '#ffffff' : colors.ink}>
              {format(v)}
            </text>
          </g>
        )),
      )}
      {yLabels.map((l, r) => (
        <text key={l} x={L - 14} y={T + r * ch + ch / 2} textAnchor="end" dominantBaseline="middle" fontSize="18" fill={colors.ink}>{l}</text>
      ))}
      {xLabels.map((l, c) => (
        <text key={l} x={L + c * cw + cw / 2} y={H - B + 30} textAnchor="middle" fontSize="18" fill={colors.ink}>{l}</text>
      ))}
      {xTitle && <text x={L + (W - L - R) / 2} y={H - 8} textAnchor="middle" fontSize="16" fill={colors.muted}>{xTitle}</text>}
      {yTitle && <text x={16} y={T + (H - T - B) / 2} textAnchor="middle" fontSize="16" fill={colors.muted} transform={`rotate(-90 16 ${T + (H - T - B) / 2})`}>{yTitle}</text>}
    </SvgFrame>
  )
}
