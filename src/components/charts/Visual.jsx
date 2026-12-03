// Maps a { type, ...props } config object to a visual component.
// Add new visual types here.
import BarChartViz from './BarChartViz'
import HistogramViz from './HistogramViz'
import CountPlotViz from './CountPlotViz'
import BoxPlotViz from './BoxPlotViz'
import ViolinViz from './ViolinViz'
import ScatterViz from './ScatterViz'
import HeatmapViz from './HeatmapViz'
import CorrelationMatrixViz from './CorrelationMatrixViz'
import ConfusionMatrixViz from './ConfusionMatrixViz'
import DonutViz from './DonutViz'
import ROCCurveViz from './ROCCurveViz'
import ForestPlotViz from './ForestPlotViz'
import IntervalViz from './IntervalViz'
import ImageFigure from './ImageFigure'
import StatTable from '../tables/StatTable'
import ModelComparisonTable from '../tables/ModelComparisonTable'
import Formula from '../ui/Formula'
import Workflow from '../ui/Workflow'
import KPICard from '../ui/KPICard'
import BulletList from '../ui/BulletList'

export const VISUALS = {
  bar: BarChartViz,
  histogram: HistogramViz,
  count: CountPlotViz,
  box: BoxPlotViz,
  violin: ViolinViz,
  scatter: ScatterViz,
  heatmap: HeatmapViz,
  correlation: CorrelationMatrixViz,
  confusion: ConfusionMatrixViz,
  donut: DonutViz,
  pie: (p) => <DonutViz donut={false} {...p} />,
  roc: ROCCurveViz,
  forest: ForestPlotViz,
  interval: IntervalViz,
  image: ImageFigure,
  table: StatTable,
  models: ModelComparisonTable,
  formula: Formula,
  workflow: Workflow,
  kpi: KPICard,
  bullets: BulletList,
}

export default function Visual({ visual }) {
  if (!visual) return null
  const { type, ...props } = visual
  const C = VISUALS[type]
  if (!C) return <div className="text-down">Unknown visual type: {type}</div>
  return <C {...props} />
}
