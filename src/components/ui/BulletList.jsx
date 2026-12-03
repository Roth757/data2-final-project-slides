import Rich from './Rich'

export default function BulletList({ items = [], size = 'md', numbered = false }) {
  const text = { sm: 'text-[24px]', md: 'text-[30px]', lg: 'text-[34px]' }[size]
  return (
    <ul className={`space-y-6 ${text} leading-snug text-muted`}>
      {items.map((it, i) => {
        const item = typeof it === 'string' ? { text: it } : it
        return (
          <li key={i} className="flex gap-4">
            {numbered ? (
              <span className="num mt-0.5 shrink-0 font-semibold text-accent">{item.tag || `${i + 1}.`}</span>
            ) : (
              <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-accent" />
            )}
            <span>
              <Rich text={item.text} />
              {item.sub && <span className="mt-1 block text-[0.8em] text-muted/80"><Rich text={item.sub} /></span>}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
