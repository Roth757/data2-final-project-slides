import { LAYOUTS } from '../layouts'

export default function SlideRenderer({ slide, meta }) {
  const Layout = LAYOUTS[slide.layout] || LAYOUTS.bullets
  return (
    <div className="h-full w-full bg-surface text-ink">
      <Layout slide={slide} meta={meta} />
    </div>
  )
}
