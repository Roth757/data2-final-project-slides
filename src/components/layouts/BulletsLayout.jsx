import SlideShell from './SlideShell'
import Reveal from './Reveal'
import BulletList from '../ui/BulletList'
import Visual from '../charts/Visual'
import Takeaway from '../ui/Takeaway'

// bullets + optional side visual
export default function BulletsLayout({ slide, meta }) {
  const hasSide = Boolean(slide.visual)
  return (
    <SlideShell slide={slide} meta={meta} bodyClass="flex flex-col gap-6">
      <div className={`grid min-h-0 flex-1 gap-14 ${hasSide ? 'grid-cols-[1fr_1fr]' : 'grid-cols-1'}`}>
        <Reveal delay={0.1} className="min-h-0">
          <BulletList items={slide.bullets} numbered={slide.numbered} size={slide.size || 'md'} />
        </Reveal>
        {hasSide && (
          <Reveal delay={0.2} className="min-h-0">
            <Visual visual={slide.visual} />
          </Reveal>
        )}
      </div>
      {slide.takeaway && (
        <Reveal delay={0.3}>
          <Takeaway>{slide.takeaway}</Takeaway>
        </Reveal>
      )}
    </SlideShell>
  )
}
