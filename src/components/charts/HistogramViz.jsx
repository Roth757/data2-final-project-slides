import { useMemo } from 'react'
import BarChartViz from './BarChartViz'

// values: raw numbers; bins: count; or pass precomputed bins [{label, value}]
export default function HistogramViz({ values = [], bins = 20, precomputed, color, valueFormat }) {
  const data = useMemo(() => {
    if (precomputed) return precomputed
    if (!values.length) return []
    const min = Math.min(...values)
    const max = Math.max(...values)
    const w = (max - min) / bins || 1
    const counts = Array.from({ length: bins }, (_, i) => ({ label: (min + w * (i + 0.5)).toFixed(1), value: 0 }))
    values.forEach((v) => counts[Math.min(Math.floor((v - min) / w), bins - 1)].value++)
    return counts
  }, [values, bins, precomputed])
  return <BarChartViz data={data} series={[{ key: 'value', name: 'Count', color }]} showValues={false} valueFormat={valueFormat} />
}
