import { ChevronLeft, ChevronRight, LayoutGrid, ListTree, Maximize, Minimize, Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

const Btn = ({ onClick, title, children, disabled }) => (
  <button
    onClick={onClick}
    title={title}
    disabled={disabled}
    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition hover:bg-line/60 hover:text-ink disabled:opacity-30"
  >
    {children}
  </button>
)

export default function Controls({ index, total, slide, onPrev, onNext, onToc, onOverview, fullscreen }) {
  const { mode, toggle } = useTheme()
  return (
    <div className="flex h-14 items-center justify-between gap-4 px-4">
      <div className="flex min-w-0 items-center gap-1">
        <Btn onClick={onToc} title="Table of contents (T)"><ListTree className="h-5 w-5" /></Btn>
        <Btn onClick={onOverview} title="Slide overview (O)"><LayoutGrid className="h-5 w-5" /></Btn>
        <div className="ml-3 truncate text-sm text-muted">
          {slide.sectionNumber ? `${slide.sectionNumber} — ${slide.sectionTitle}` : slide.layout === 'title' ? 'Title' : ''}
          {slide.subsectionLabel ? ` | ${slide.subsectionLabel}` : ''}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Btn onClick={onPrev} title="Previous (←)" disabled={index === 0}><ChevronLeft className="h-5 w-5" /></Btn>
        <span className="num min-w-[72px] text-center text-sm font-medium text-ink">
          {index + 1} <span className="text-muted">/ {total}</span>
        </span>
        <Btn onClick={onNext} title="Next (→ / Space)" disabled={index === total - 1}><ChevronRight className="h-5 w-5" /></Btn>
      </div>
      <div className="flex items-center gap-1">
        <Btn onClick={toggle} title="Toggle dark / light (D)">{mode === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}</Btn>
        <Btn onClick={fullscreen.toggle} title="Fullscreen (F)">{fullscreen.isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}</Btn>
      </div>
    </div>
  )
}
