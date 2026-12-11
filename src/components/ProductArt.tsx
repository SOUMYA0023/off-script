import type { Product } from '../data/products'

// Original SVG mockups so the store looks like merch before real product photos exist.
const SHAPES: Record<Product['garment'], string> = {
  tee: 'M130 70 L170 55 Q200 85 230 55 L270 70 L345 125 L310 185 L280 165 L280 410 L120 410 L120 165 L90 185 L55 125 Z',
  hoodie:
    'M140 80 Q150 40 200 35 Q250 40 260 80 L280 88 L345 150 L330 380 L300 380 L300 200 L292 415 L108 415 L100 200 L100 380 L70 380 L55 150 L120 88 Z',
  tank: 'M150 60 Q155 120 200 125 Q245 120 250 60 L275 62 Q270 150 300 180 L300 415 L100 415 L100 180 Q130 150 125 62 Z',
  tote: 'M90 160 L310 160 L325 420 L75 420 Z',
  cap: 'M80 300 Q80 170 200 160 Q320 170 320 300 Z',
}

export default function ProductArt({ product, className = '' }: { product: Product; className?: string }) {
  const { garment, color, ink, print } = product
  const textY = garment === 'cap' ? 245 : garment === 'tote' ? 270 : 230
  const size = garment === 'cap' ? 30 : 38

  return (
    <svg viewBox="0 0 400 480" className={className} role="img" aria-label={`${product.name} ${product.type}`}>
      <defs>
        <radialGradient id={`bg-${product.slug}`} cx="50%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#2a2a35" />
          <stop offset="100%" stopColor="#101015" />
        </radialGradient>
        <linearGradient id={`shade-${product.slug}`} x1="0" x2="1">
          <stop offset="0%" stopColor="#000" stopOpacity="0.18" />
          <stop offset="50%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill={`url(#bg-${product.slug})`} />
      <ellipse cx="200" cy="440" rx="140" ry="12" fill="#000" opacity="0.35" />

      {garment === 'tote' && (
        <path d="M140 165 Q140 70 200 70 Q260 70 260 165" fill="none" stroke={color} strokeWidth="14" />
      )}
      {garment === 'cap' && (
        <path d="M60 300 Q200 280 360 330 Q300 350 200 330 Q120 318 60 300 Z" fill={color} stroke="#000" strokeOpacity="0.2" />
      )}

      <path d={SHAPES[garment]} fill={color} stroke="#000" strokeOpacity="0.25" strokeWidth="2" />
      <path d={SHAPES[garment]} fill={`url(#shade-${product.slug})`} />

      {garment === 'hoodie' && (
        <>
          <path d="M160 82 Q200 130 240 82" fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="3" />
          <path d="M140 330 L260 330 L250 390 L150 390 Z" fill="#000" opacity="0.12" />
        </>
      )}

      {product.logo ? (
        <image
          href="/brand/print-2d.webp"
          x={garment === 'cap' ? 135 : 120}
          y={garment === 'cap' ? 190 : 175}
          width={garment === 'cap' ? 130 : 160}
          preserveAspectRatio="xMidYMid meet"
        />
      ) : (
      <g fontFamily="Anton, Impact, sans-serif" textAnchor="middle" fill={ink}>
        {print.map((line, i) => (
          <text key={line} x="200" y={textY + i * (size + 4)} fontSize={size} letterSpacing="1">
            {line}
          </text>
        ))}
      </g>
      )}
    </svg>
  )
}
