interface Props {
  items: string[]
  className?: string
  reverse?: boolean
  separator?: string
}

export default function Marquee({ items, className = '', reverse, separator = '•' }: Props) {
  const row = [...items, ...items, ...items, ...items]
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`flex w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {row.map((t, i) => (
              <span key={i} className="flex items-center">
                <span className="px-4">{t}</span>
                <span className="opacity-60">{separator}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
