import { Bar, BarChart, CartesianGrid, Cell, LabelList, Legend, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useTheme } from '../../hooks/useTheme'
import ChartTooltip from './ChartTooltip'

/**
 * data: [{ label, <key>: number, ... }]
 * series: [{ key, name, color? }]  (defaults to single 'value' series)
 * horizontal, referenceLine: { value, label }, highlight: { [label]: colorKey|hex },
 * valueFormat: (v) => string, domain: [min, max], showValues
 */
export default function BarChartViz({
  data,
  series = [{ key: 'value', name: 'Value' }],
  horizontal = false,
  referenceLine,
  highlight = {},
  valueFormat = (v) => v,
  domain,
  showValues = true,
  height = '100%',
  categoryWidth = 220,
  legend,
  barSize,
}) {
  const { colors, series: palette } = useTheme()
  const resolve = (c) => (c && colors[c]) || c
  const catAxis = { dataKey: 'label', type: 'category', tick: { fill: colors.ink, fontSize: 17 }, axisLine: false, tickLine: false }
  const valAxis = { type: 'number', domain: domain || [0, 'auto'], tick: { fill: colors.muted, fontSize: 15 }, axisLine: false, tickLine: false, tickFormatter: valueFormat }
  const showLegend = legend ?? series.length > 1

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout={horizontal ? 'vertical' : 'horizontal'} margin={{ top: 28, right: 56, left: 8, bottom: 8 }} barCategoryGap="22%">
        <CartesianGrid stroke={colors.line} horizontal={!horizontal} vertical={horizontal} />
        {horizontal ? (
          <>
            <XAxis {...valAxis} />
            <YAxis {...catAxis} width={categoryWidth} />
          </>
        ) : (
          <>
            <XAxis {...catAxis} interval={0} />
            <YAxis {...valAxis} width={64} />
          </>
        )}
        <Tooltip content={<ChartTooltip format={valueFormat} />} cursor={{ fill: colors.line, opacity: 0.4 }} />
        {showLegend && <Legend wrapperStyle={{ fontSize: 16, color: colors.ink }} />}
        {series.map((s, si) => (
          <Bar key={s.key} dataKey={s.key} name={s.name} fill={resolve(s.color) || palette[si]} radius={horizontal ? [0, 6, 6, 0] : [6, 6, 0, 0]} barSize={barSize} isAnimationActive={false}>
            {series.length === 1 && data.map((d) => <Cell key={d.label} fill={resolve(highlight[d.label]) || resolve(s.color) || palette[0]} />)}
            {showValues && <LabelList dataKey={s.key} position={horizontal ? 'right' : 'top'} formatter={valueFormat} style={{ fill: colors.ink, fontSize: 16, fontWeight: 600 }} />}
          </Bar>
        ))}
        {referenceLine && (
          <ReferenceLine
            {...(horizontal ? { x: referenceLine.value } : { y: referenceLine.value })}
            stroke={colors.ink}
            strokeDasharray="6 4"
            label={{ value: referenceLine.label, position: horizontal ? 'top' : 'insideTopRight', fill: colors.ink, fontSize: 15 }}
          />
        )}
      </BarChart>
    </ResponsiveContainer>
  )
}
