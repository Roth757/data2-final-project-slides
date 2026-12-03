import SlideShell from './SlideShell'
import Reveal from './Reveal'
import Workflow from '../ui/Workflow'
import Visual from '../charts/Visual'
import Takeaway from '../ui/Takeaway'

export default function WorkflowLayout({ slide, meta }) {
  return (
    <SlideShell slide={slide} meta={meta} bodyClass="flex flex-col gap-8">
      <Reveal delay={0.1}>
        <Workflow steps={slide.steps} />
      </Reveal>
      {slide.visual && (
        <Reveal delay={0.25} className="min-h-0 flex-1">
          <Visual visual={slide.visual} />
        </Reveal>
      )}
      {slide.takeaway && (
        <Reveal delay={0.35} className={slide.visual ? '' : 'mt-auto'}>
          <Takeaway>{slide.takeaway}</Takeaway>
        </Reveal>
      )}
    </SlideShell>
  )
}
