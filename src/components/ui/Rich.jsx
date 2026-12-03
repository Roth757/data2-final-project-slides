import katex from 'katex'

// Renders strings with **bold**, ==highlight== and \\( inline math \\) markers.
export default function Rich({ text }) {
  if (text == null) return null
  if (typeof text !== 'string') return text
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==|\\\(.+?\\\))/g)
  return parts.map((p, i) => {
    if (p.startsWith('**')) return <strong key={i} className="font-semibold text-ink">{p.slice(2, -2)}</strong>
    if (p.startsWith('==')) return <span key={i} className="font-semibold text-accent">{p.slice(2, -2)}</span>
    if (p.startsWith('\\('))
      return <span key={i} dangerouslySetInnerHTML={{ __html: katex.renderToString(p.slice(2, -2), { throwOnError: false }) }} />
    return <span key={i}>{p}</span>
  })
}
