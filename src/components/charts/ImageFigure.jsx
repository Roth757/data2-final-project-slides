// Displays a figure exported from Python / Matplotlib / Seaborn / Jupyter.
export default function ImageFigure({ src, alt = '', caption, crop }) {
  const style = crop ? { objectPosition: crop } : undefined
  return (
    <figure className="flex h-full w-full flex-col items-center justify-center">
      <div className="flex min-h-0 w-full flex-1 items-center justify-center rounded-2xl bg-white p-3 dark:ring-1 dark:ring-line">
        <img src={src} alt={alt} className="max-h-full max-w-full object-contain" style={style} />
      </div>
      {caption && <figcaption className="mt-2 text-center text-[15px] text-muted">{caption}</figcaption>}
    </figure>
  )
}
