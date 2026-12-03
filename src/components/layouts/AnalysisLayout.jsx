import SlideShell from './SlideShell'
import Reveal from './Reveal'
import Visual from '../charts/Visual'
import Takeaway from '../ui/Takeaway'
import BulletList from '../ui/BulletList'
import Rich from '../ui/Rich'

/**
 * Standard analytical slide: visual + interpretation + takeaway.
 * slide.visual, slide.visualTitle, slide.interpretation (string | string[]),
 * slide.ratio: e.g. '1.6fr 1fr' (visual : text), slide.side: 'right'|'left' for text
 */
export default function AnalysisLayout({ slide, meta }) {
  const text = slide.interpretation
  const textFirst = slide.side === 'left'
  const cols = text ? slide.ratio || '1.55fr 1fr' : '1fr'
  const visualBlock = (
    <Reveal delay={0.1} className="flex min-h-0 flex-col">
      {slide.visualTitle && <div className="mb-3 text-[19px] font-semibold text-ink">{slide.visualTitle}</div>}
      <div className={`min-h-0 flex-1 ${slide.visualClass || ''}`}>
        <Visual visual={slide.visual} />
      </div>
      {slide.source && <div className="mt-2 text-sm text-muted">{slide.source}</div>}
    </Reveal>
  )
  const textBlock = text && (
    <Reveal delay={0.2} className="flex min-h-0 flex-col justify-center">
      {slide.interpretationTitle !== false && (
        <div className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">{slide.interpretationTitle || 'What it shows'}</div>
      )}
      {Array.isArray(text) ? <BulletList items={text} size={slide.textSize || 'sm'} /> : <p className="text-[22px] leading-snug text-muted"><Rich text={text} /></p>}
    </Reveal>
  )
  return (
    <SlideShell slide={slide} meta={meta} bodyClass="flex flex-col gap-6">
      <div className="grid min-h-0 flex-1 gap-12" style={{ gridTemplateColumns: textFirst ? cols.split(' ').reverse().join(' ') : cols }}>
        {textFirst ? textBlock : visualBlock}
        {textFirst ? visualBlock : textBlock}
      </div>
      {slide.takeaway && (
        <Reveal delay={0.3}>
          <Takeaway>{slide.takeaway}</Takeaway>
        </Reveal>
      )}
    </SlideShell>
  )
}
