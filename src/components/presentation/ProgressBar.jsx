export default function ProgressBar({ index, total, toc, onJump }) {
  const pct = total > 1 ? (index / (total - 1)) * 100 : 100
  return (
    <div className="group relative h-1.5 w-full bg-line/60">
      <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${pct}%` }} />
      {toc.map((s) => (
        <button
          key={s.number}
          title={`${s.number} — ${s.title}`}
          onClick={() => onJump(s.start)}
          className="absolute top-0 h-full w-1 -translate-x-1/2 bg-surface/80 hover:bg-ink"
          style={{ left: `${(s.start / Math.max(total - 1, 1)) * 100}%` }}
        />
      ))}
    </div>
  )
}
