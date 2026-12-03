import SlideShell from './SlideShell'
import Reveal from './Reveal'
import Formula from '../ui/Formula'
import Takeaway from '../ui/Takeaway'
import Rich from '../ui/Rich'

// formulas: [{ label, tex, note }]
export default function FormulaLayout({ slide, meta }) {
  const cols = slide.cols || 2
  return (
    <SlideShell slide={slide} meta={meta} bodyClass="flex flex-col gap-6">
      <div className="grid min-h-0 flex-1 content-start gap-x-14 gap-y-8" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {slide.formulas.map((f, i) => (
          <Reveal key={i} delay={0.08 * i} className="rounded-2xl border border-line px-7 py-5">
            <Formula tex={f.tex} label={f.label} className="formula-card" />
            {f.note && <p className="mt-2 text-[18px] leading-snug text-muted"><Rich text={f.note} /></p>}
          </Reveal>
        ))}
      </div>
      {slide.takeaway && (
        <Reveal delay={0.4}>
          <Takeaway>{slide.takeaway}</Takeaway>
        </Reveal>
      )}
    </SlideShell>
  )
}
