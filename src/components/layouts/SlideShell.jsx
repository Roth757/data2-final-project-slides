import Rich from '../ui/Rich'
import Reveal from './Reveal'

// Common chrome for content slides: section header, title, body.
export default function SlideShell({ slide, meta, children, bodyClass = '' }) {
  return (
    <div className="flex h-full w-full flex-col px-[88px] pb-[60px] pt-[52px]">
      <header className="flex items-center justify-between text-[17px]">
        <div className="flex items-center gap-3 font-medium">
          <span className="num font-semibold text-accent">{slide.sectionNumber}</span>
          <span className="text-muted">—</span>
          <span className="text-ink">{slide.sectionTitle}</span>
          {slide.subsectionLabel && (
            <>
              <span className="mx-1 h-4 w-px bg-line" />
              <span className="text-muted">{slide.subsectionLabel}</span>
            </>
          )}
        </div>
        <div className="text-muted">{meta.shortTitle}</div>
      </header>
      {slide.title && (
        <Reveal className="mt-7">
          <h2 className="max-w-[1300px] text-[50px] font-semibold leading-[1.08] tracking-tight text-ink">
            <Rich text={slide.title} />
          </h2>
          {slide.lead && <p className="mt-3 max-w-[1250px] text-[23px] leading-snug text-muted"><Rich text={slide.lead} /></p>}
        </Reveal>
      )}
      <div className={`mt-8 min-h-0 flex-1 ${bodyClass}`}>{children}</div>
    </div>
  )
}
