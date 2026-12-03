import SlideShell from './SlideShell'
import Reveal from './Reveal'
import KPICard from '../ui/KPICard'
import Visual from '../charts/Visual'
import Takeaway from '../ui/Takeaway'
import BulletList from '../ui/BulletList'

// kpis: [{ value, label, sub, tone }], optional visual or bullets below
export default function KPILayout({ slide, meta }) {
  return (
    <SlideShell slide={slide} meta={meta} bodyClass="flex flex-col gap-10">
      <div className="grid gap-10" style={{ gridTemplateColumns: `repeat(${slide.kpis.length}, minmax(0, 1fr))` }}>
        {slide.kpis.map((k, i) => (
          <Reveal key={i} delay={0.08 * i} className="border-t-2 border-accent/60 pt-6">
            <KPICard {...k} size={slide.kpiSize || 'md'} />
          </Reveal>
        ))}
      </div>
      {(slide.visual || slide.bullets) && (
        <Reveal delay={0.35} className="min-h-0 flex-1">
          {slide.visual ? <Visual visual={slide.visual} /> : <BulletList items={slide.bullets} size="sm" />}
        </Reveal>
      )}
      {slide.takeaway && (
        <Reveal delay={0.45} className={slide.visual || slide.bullets ? '' : 'mt-auto'}>
          <Takeaway>{slide.takeaway}</Takeaway>
        </Reveal>
      )}
    </SlideShell>
  )
}
