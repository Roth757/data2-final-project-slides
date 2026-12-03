import HeatmapViz from './HeatmapViz'

// labels: string[], matrix: correlation coefficients
export default function CorrelationMatrixViz({ labels, matrix }) {
  return <HeatmapViz matrix={matrix} xLabels={labels} yLabels={labels} scale="diverging" domain={[-1, 1]} format={(v) => v.toFixed(2)} cellFont={16} />
}
