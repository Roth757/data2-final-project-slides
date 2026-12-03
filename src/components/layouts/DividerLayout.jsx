import Reveal from './Reveal'

export default function DividerLayout({ slide }) {
  return (
    <div className="relative flex h-full w-full items-center overflow-hidden px-[120px]">
      <div className="num pointer-events-none absolute -right-10 bottom-[-120px] select-none text-[560px] font-bold leading-none text-accent/[0.07]">{slide.sectionNumber}</div>
      <div className="relative grid w-full grid-cols-[1fr_520px] items-center gap-20">
        <div>
          <Reveal>
            <div className="num text-[34px] font-semibold text-accent">{slide.sectionNumber}</div>
            <h2 className="mt-4 text-[96px] font-semibold leading-[1.0] tracking-tight text-ink">{slide.sectionTitle}</h2>
          </Reveal>
          {slide.summary && (
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-[820px] text-[28px] leading-snug text-muted">{slide.summary}</p>
            </Reveal>
          )}
        </div>
        {slide.subsectionList?.length > 0 && (
          <Reveal delay={0.25} className="border-l-2 border-accent/40 pl-10">
            <ul className="space-y-4 text-[24px] text-muted">
              {slide.subsectionList.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </Reveal>
        )}
      </div>
    </div>
  )
}
