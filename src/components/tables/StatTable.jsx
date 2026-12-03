import Rich from '../ui/Rich'

/**
 * columns: [{ key, label, align?: 'left'|'right'|'center', mono?, width? }]
 * rows: [{ ...values, _highlight?: 'accent'|'muted'|'up'|'down', _bold? }]
 */
export default function StatTable({ columns, rows, size = 'md', note }) {
  const text = { sm: 'text-[16px]', md: 'text-[19px]', lg: 'text-[22px]' }[size]
  const pad = { sm: 'py-2', md: 'py-3', lg: 'py-3.5' }[size]
  const hl = { accent: 'bg-accent/10', muted: 'bg-line/40', up: 'bg-up/10', down: 'bg-down/10' }
  return (
    <div className="w-full">
      <table className={`w-full border-collapse ${text}`}>
        <thead>
          <tr className="border-b-2 border-ink/80">
            {columns.map((c) => (
              <th key={c.key} style={{ width: c.width }} className={`${pad} px-3 text-[0.82em] font-semibold uppercase tracking-wider text-muted ${alignCls(c.align)}`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`border-b border-line ${hl[r._highlight] || ''}`}>
              {columns.map((c) => (
                <td key={c.key} className={`${pad} px-3 leading-snug ${alignCls(c.align)} ${c.mono ? 'font-mono text-[0.92em]' : ''} ${r._bold ? 'font-semibold text-ink' : c.primary ? 'font-medium text-ink' : 'text-muted'} num`}>
                  <Rich text={r[c.key]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {note && <div className="mt-3 text-[15px] text-muted">{note}</div>}
    </div>
  )
}
const alignCls = (a) => ({ right: 'text-right', center: 'text-center' })[a] || 'text-left'
