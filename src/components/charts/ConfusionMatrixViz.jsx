import HeatmapViz from './HeatmapViz'

// matrix: [[TN, FP], [FN, TP]] (rows = actual, cols = predicted)
export default function ConfusionMatrixViz({ matrix, labels = ['Down', 'Up'] }) {
  return (
    <HeatmapViz
      matrix={matrix}
      xLabels={labels.map((l) => `Pred. ${l.toLowerCase()}`)}
      yLabels={labels.map((l) => `Actual ${l.toLowerCase()}`)}
      xTitle="Predicted"
      cellFont={44}
    />
  )
}
