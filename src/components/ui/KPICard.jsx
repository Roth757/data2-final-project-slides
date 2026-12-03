export default function KPICard({ value, label, sub, tone = 'default', size = 'md' }) {
  const toneCls = { default: 'text-ink', accent: 'text-accent', up: 'text-up', down: 'text-down', navy: 'text-accent2' }[tone]
  const sizeCls = { sm: 'text-4xl', md: 'text-6xl', lg: 'text-7xl' }[size]
  return (
    <div className="flex flex-col">
      <div className={`num font-semibold tracking-tight ${sizeCls} ${toneCls}`}>{value}</div>
      <div className="mt-2 text-xl font-medium text-ink">{label}</div>
      {sub && <div className="mt-1 text-base text-muted">{sub}</div>}
    </div>
  )
}
