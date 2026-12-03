// Turns the nested presentation config into a flat list of slides with
// automatic section numbers ("01"), subsection letters ("A.") and
// slide numbers. Nothing here is topic-specific.

const pad = (n) => String(n).padStart(2, '0')
const letter = (i) => String.fromCharCode(65 + i)

export function buildDeck(presentation) {
  const slides = []
  const toc = []
  const { options = {} } = presentation

  ;(presentation.opening || []).forEach((s, i) => slides.push({ ...s, key: `open-${i}`, kind: 'opening' }))

  presentation.sections
    .filter((sec) => !sec.hidden)
    .forEach((sec, si) => {
      const number = pad(si + 1)
      const tocEntry = { number, title: sec.title, start: slides.length, subsections: [] }
      if (options.sectionDividers !== false && sec.divider !== false) {
        slides.push({
          key: `${sec.id}-divider`,
          layout: 'divider',
          kind: 'divider',
          sectionNumber: number,
          sectionTitle: sec.title,
          summary: sec.summary,
          subsectionList: [],
        })
      }
      const divider = slides[slides.length - 1]?.kind === 'divider' ? slides[slides.length - 1] : null
      const letters = new Map()
      ;(sec.slides || [])
        .filter((s) => !s.hidden)
        .forEach((s, i) => {
          let subsection = s.subsection
          if (subsection && sec.letterSubsections !== false) {
            if (!letters.has(subsection)) {
              letters.set(subsection, letter(letters.size))
              tocEntry.subsections.push({ label: `${letters.get(subsection)}. ${subsection}`, start: slides.length })
            }
            subsection = `${letters.get(subsection)}. ${subsection}`
          } else if (subsection) {
            tocEntry.subsections.push({ label: subsection, start: slides.length })
          }
          slides.push({
            ...s,
            key: s.id || `${sec.id}-${i}`,
            kind: 'content',
            sectionId: sec.id,
            sectionNumber: number,
            sectionTitle: sec.title,
            subsectionLabel: subsection,
          })
        })
      if (divider) divider.subsectionList = tocEntry.subsections.map((x) => x.label)
      toc.push(tocEntry)
    })

  ;(presentation.closing || []).forEach((s, i) => slides.push({ ...s, key: `close-${i}`, kind: 'closing' }))

  return { slides: slides.map((s, i) => ({ ...s, number: i + 1 })), toc }
}
