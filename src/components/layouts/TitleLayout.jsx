import Reveal from './Reveal'
import Rich from '../ui/Rich'

export default function TitleLayout({ slide, meta }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden px-[110px] py-[80px]">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[720px] w-[720px] rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-60 right-60 h-[520px] w-[520px] rounded-full bg-accent2/10 blur-3xl" />
      <Reveal className="relative flex items-center justify-between">
        {meta.logo && <img src={meta.logo} alt={meta.institution} className="h-[64px] dark:rounded-lg dark:bg-white dark:p-1" />}
        <span className="text-lg font-medium uppercase tracking-[0.2em] text-muted">{meta.course}</span>
      </Reveal>
      <div className="relative">
        <Reveal delay={0.1}>
          <div className="mb-6 text-xl font-semibold uppercase tracking-[0.22em] text-accent">{slide.kicker || meta.kicker}</div>
          <h1 className="max-w-[1250px] text-[92px] font-semibold leading-[1.0] tracking-tight text-ink">
            <Rich text={slide.title || meta.title} />
          </h1>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mt-8 max-w-[1100px] text-[30px] leading-snug text-muted"><Rich text={slide.subtitle || meta.subtitle} /></p>
        </Reveal>
      </div>
      <Reveal delay={0.4} className="relative flex items-end justify-between border-t border-line pt-8 text-[22px]">
        <div className="flex gap-16">
          <div>
            <div className="text-sm font-semibold uppercase tracking-wider text-muted">Presented by</div>
            <div className="mt-1 font-medium text-ink">{meta.authors.map((a) => a.name).join(' · ')}</div>
          </div>
          {meta.supervisor && (
            <div>
              <div className="text-sm font-semibold uppercase tracking-wider text-muted">{meta.supervisor.role}</div>
              <div className="mt-1 font-medium text-ink">{meta.supervisor.name}</div>
            </div>
          )}
        </div>
        <div className="text-right text-muted">
          <div>{meta.institution}</div>
          <div>{meta.date}</div>
        </div>
      </Reveal>
    </div>
  )
}
