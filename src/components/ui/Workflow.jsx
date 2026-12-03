import { ArrowRight } from 'lucide-react'
import Icon from './Icon'

// Horizontal process diagram: steps = [{ title, text, icon }]
export default function Workflow({ steps = [] }) {
  return (
    <div className="flex items-stretch gap-3">
      {steps.map((s, i) => (
        <div key={i} className="flex flex-1 items-center gap-3">
          <div className="flex h-full flex-1 flex-col rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center gap-3">
              <span className="num flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-base font-semibold text-accent">
                {s.icon ? <Icon name={s.icon} className="h-5 w-5" /> : i + 1}
              </span>
              <span className="text-xl font-semibold text-ink">{s.title}</span>
            </div>
            {s.text && <p className="mt-3 text-[17px] leading-snug text-muted">{s.text}</p>}
          </div>
          {i < steps.length - 1 && <ArrowRight className="h-6 w-6 shrink-0 text-muted" />}
        </div>
      ))}
    </div>
  )
}
