import Reveal from './Reveal'
import Rich from '../ui/Rich'
import KPICard from '../ui/KPICard'

// A single big message (e.g. the answer to the research question).
export default function StatementLayout({ slide }) {
  return (
    <div className="flex h-full w-full flex-col justify-center px-[140px]">
      {slide.kicker && (
        <Reveal>
          <div className="mb-6 text-xl font-semibold uppercase tracking-[0.22em] text-accent">{slide.kicker}</div>
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <h2 className="max-w-[1300px] text-[76px] font-semibold leading-[1.05] tracking-tight text-ink"><Rich text={slide.statement} /></h2>
      </Reveal>
      {slide.support && (
        <Reveal delay={0.25}>
          <p className="mt-8 max-w-[1150px] text-[28px] leading-snug text-muted"><Rich text={slide.support} /></p>
        </Reveal>
      )}
      {slide.kpis && (
        <Reveal delay={0.4} className="mt-14 flex gap-24">
          {slide.kpis.map((k, i) => <KPICard key={i} {...k} size="sm" />)}
        </Reveal>
      )}
    </div>
  )
}
