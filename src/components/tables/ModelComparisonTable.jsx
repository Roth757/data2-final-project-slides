import { Crown } from 'lucide-react'

/**
 * models: [{ name, type?: 'baseline'|'model', selected?, metrics: { key: number|string } }]
 * metrics: [{ key, label, format?, higherIsBetter? (default true), best?: boolean }]
 * Highlights the best value per metric (ignoring baselines unless includeBaselines).
 */
export default function ModelComparisonTable({ models, metrics, includeBaselines = true }) {
  const bests = Object.fromEntries(
    metrics
      .filter((m) => m.best !== false)
      .map((m) => {
        const pool = models.filter((x) => includeBaselines || x.type !== 'baseline').map((x) => x.metrics[m.key]).filter((v) => typeof v === 'number')
        return [m.key, (m.higherIsBetter ?? true) ? Math.max(...pool) : Math.min(...pool)]
      }),
  )
  return (
    <table className="w-full border-collapse text-[19px]">
      <thead>
        <tr className="border-b-2 border-ink/80">
          <th className="py-3 px-3 text-left text-[0.82em] font-semibold uppercase tracking-wider text-muted">Model</th>
          {metrics.map((m) => (
            <th key={m.key} className="py-3 px-3 text-right text-[0.82em] font-semibold uppercase tracking-wider text-muted">{m.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {models.map((x) => (
          <tr key={x.name} className={`border-b border-line ${x.type === 'baseline' ? 'bg-line/30' : ''} ${x.selected ? 'bg-accent/10' : ''}`}>
            <td className="py-3 px-3 font-medium text-ink">
              <span className="flex items-center gap-2">
                {x.name}
                {x.type === 'baseline' && <span className="rounded bg-line px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-muted">baseline</span>}
                {x.selected && <span className="flex items-center gap-1 rounded bg-accent/20 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-accent"><Crown className="h-3 w-3" />CV pick</span>}
              </span>
            </td>
            {metrics.map((m) => {
              const v = x.metrics[m.key]
              const isBest = m.best !== false && v === bests[m.key]
              return (
                <td key={m.key} className={`num py-3 px-3 text-right ${isBest ? 'font-bold text-accent' : 'text-muted'}`}>
                  {typeof v === 'number' && m.format ? m.format(v) : v}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
