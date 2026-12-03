import SlideShell from './SlideShell'
import Reveal from './Reveal'
import Visual from '../charts/Visual'
import Takeaway from '../ui/Takeaway'
import BulletList from '../ui/BulletList'
import Icon from '../ui/Icon'
import Rich from '../ui/Rich'

/**
 * Two (or three) columns. columns: [{ heading, icon, tone, bullets?, visual?, text? }]
 */
export default function SplitLayout({ slide, meta }) {
  const tones = { up: 'text-up', down: 'text-down', accent: 'text-accent', navy: 'text-accent2' }
  return (
    <SlideShell slide={slide} meta={meta} bodyClass="flex flex-col gap-6">
      <div className="grid min-h-0 flex-1 gap-14" style={{ gridTemplateColumns: slide.ratio || `repeat(${slide.columns.length}, minmax(0, 1fr))` }}>
        {slide.columns.map((c, i) => (
          <Reveal key={i} delay={0.1 + i * 0.1} className={`flex min-h-0 flex-col ${slide.divided && i > 0 ? 'border-l border-line pl-14' : ''}`}>
            {c.heading && (
              <div className={`mb-5 flex items-center gap-3 text-[26px] font-semibold ${tones[c.tone] || 'text-ink'}`}>
                {c.icon && <Icon name={c.icon} className="h-7 w-7" />}
                <Rich text={c.heading} />
              </div>
            )}
            {c.text && <p className="mb-4 text-[22px] leading-snug text-muted"><Rich text={c.text} /></p>}
            {c.bullets && <BulletList items={c.bullets} size={c.size || 'sm'} numbered={c.numbered} />}
            {c.visual && (
              <div className="min-h-0 flex-1">
                <Visual visual={c.visual} />
              </div>
            )}
            {c.caption && <div className="mt-2 text-sm text-muted">{c.caption}</div>}
          </Reveal>
        ))}
      </div>
      {slide.takeaway && (
        <Reveal delay={0.35}>
          <Takeaway>{slide.takeaway}</Takeaway>
        </Reveal>
      )}
    </SlideShell>
  )
}
