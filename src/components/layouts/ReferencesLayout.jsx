import SlideShell from './SlideShell'

export default function ReferencesLayout({ slide, meta }) {
  const refs = slide.references || meta.references || []
  return (
    <SlideShell slide={{ ...slide, sectionNumber: '', sectionTitle: 'References' }} meta={meta}>
      <ol className="columns-2 gap-14 text-[15.5px] leading-snug text-muted">
        {refs.map((r, i) => (
          <li key={i} className="mb-2.5 break-inside-avoid">{r}</li>
        ))}
      </ol>
    </SlideShell>
  )
}
