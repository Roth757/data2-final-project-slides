import { useMemo, useState, useEffect } from 'react'
import { buildDeck } from '../../config/buildDeck'
import { useDeck } from '../../hooks/useDeck'
import { useFullscreen } from '../../hooks/useFullscreen'
import { useTheme } from '../../hooks/useTheme'
import Stage from './Stage'
import Controls from './Controls'
import ProgressBar from './ProgressBar'
import TableOfContents from './TableOfContents'
import Overview from './Overview'

export default function Deck({ presentation }) {
  const { slides, toc } = useMemo(() => buildDeck(presentation), [presentation])
  const meta = presentation.meta
  const [tocOpen, setTocOpen] = useState(false)
  const [overviewOpen, setOverviewOpen] = useState(false)
  const fullscreen = useFullscreen()
  const { toggle: toggleTheme } = useTheme()

  const shortcuts = useMemo(
    () => ({ f: fullscreen.toggle, o: () => setOverviewOpen((v) => !v), t: () => setTocOpen((v) => !v), d: toggleTheme }),
    [fullscreen.toggle, toggleTheme],
  )
  const { index, direction, next, prev, goTo } = useDeck(slides.length, {
    onEscape: () => (setTocOpen(false), setOverviewOpen(false)),
    shortcuts,
  })

  useEffect(() => {
    document.title = meta.shortTitle || meta.title
  }, [meta])

  const jump = (i) => {
    goTo(i)
    setTocOpen(false)
    setOverviewOpen(false)
  }
  const slide = slides[index]
  const presenting = fullscreen.isFullscreen

  return (
    <div className="flex h-full w-full flex-col">
      <div className="min-h-0 flex-1" onClick={(e) => presenting && e.target === e.currentTarget && next()}>
        <Stage slide={slide} meta={meta} direction={direction} padding={presenting ? 0 : 48} />
      </div>
      <ProgressBar index={index} total={slides.length} toc={toc} onJump={jump} />
      {!presenting && (
        <Controls
          index={index}
          total={slides.length}
          slide={slide}
          onPrev={prev}
          onNext={next}
          onToc={() => setTocOpen(true)}
          onOverview={() => setOverviewOpen(true)}
          fullscreen={fullscreen}
        />
      )}
      <TableOfContents open={tocOpen} onClose={() => setTocOpen(false)} toc={toc} index={index} onJump={jump} meta={meta} />
      <Overview open={overviewOpen} onClose={() => setOverviewOpen(false)} slides={slides} index={index} onJump={jump} meta={meta} />
    </div>
  )
}
