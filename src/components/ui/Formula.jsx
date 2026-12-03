import katex from 'katex'
import { useMemo } from 'react'

export default function Formula({ tex, display = true, label, className = '' }) {
  const html = useMemo(
    () => katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore' }),
    [tex, display],
  )
  return (
    <div className={className}>
      {label && <div className="mb-1 text-[15px] font-medium uppercase tracking-wider text-muted">{label}</div>}
      <div className="text-ink" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}
