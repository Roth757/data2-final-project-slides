import BarChartViz from './BarChartViz'

// data: [{ label, value }] or grouped: data [{label, a, b}], series [...]
export default function CountPlotViz(props) {
  return <BarChartViz valueFormat={(v) => v} {...props} />
}
