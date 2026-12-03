import Reveal from './Reveal'

export default function EndLayout({ slide, meta }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden text-center">
      <div className="pointer-events-none absolute h-[700px] w-[700px] rounded-full bg-accent/10 blur-3xl" />
      <Reveal className="relative">
        <h2 className="text-[120px] font-semibold tracking-tight text-ink">{slide.title || 'Thank you'}</h2>
      </Reveal>
      <Reveal delay={0.15} className="relative">
        <p className="mt-4 text-[34px] text-muted">{slide.subtitle || 'Questions & discussion'}</p>
      </Reveal>
      <Reveal delay={0.3} className="relative mt-16 text-[22px] text-muted">
        {meta.authors.map((a) => a.name).join(' · ')} — {meta.institution}
      </Reveal>
    </div>
  )
}
