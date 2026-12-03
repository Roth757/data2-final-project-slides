import { Lightbulb } from 'lucide-react'

export default function Takeaway({ children, label = 'Key takeaway' }) {
  if (!children) return null
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-accent/10 px-6 py-4">
      <Lightbulb className="mt-1 h-6 w-6 shrink-0 text-accent" />
      <div>
        <div className="text-sm font-semibold uppercase tracking-wider text-accent">{label}</div>
        <div className="mt-1 text-[22px] leading-snug text-ink">{children}</div>
      </div>
    </div>
  )
}
