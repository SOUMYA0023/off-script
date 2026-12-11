import { Link } from 'react-router-dom'
import { formatPrice, type Product } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductArt from './ProductArt'

export function CartIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2" />
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
    </svg>
  )
}

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const quickSize = product.sizes.includes('M') ? 'M' : product.sizes[0]

  return (
    <div className="group relative">
      <Link to={`/product/${product.slug}`} className="block overflow-hidden rounded-lg">
        <ProductArt product={product} className="aspect-[5/6] w-full transition duration-500 group-hover:scale-105" />
      </Link>
      {product.badge && (
        <span className="absolute top-3 left-3 rounded bg-paper px-2 py-1 font-display text-xs uppercase tracking-wider text-ink">
          {product.badge}
        </span>
      )}
      <button
        onClick={() => add(product.slug, quickSize)}
        className="absolute top-3 right-3 grid h-10 w-10 place-items-center rounded-md bg-cream text-ink shadow transition hover:bg-flame"
        aria-label={`Quick add ${product.name} (${quickSize})`}
        title={`Quick add (${quickSize})`}
      >
        <CartIcon />
      </button>
      <Link to={`/product/${product.slug}`} className="mt-4 block text-center">
        <h3 className="font-display text-lg uppercase tracking-wide">
          {product.name} <span className="text-cream/50">|</span> {product.type}
        </h3>
        <p className="mt-1 text-sm font-semibold text-flame">
          {formatPrice(product.price)}
          {product.compareAt && <span className="ml-2 text-cream/40 line-through">{formatPrice(product.compareAt)}</span>}
        </p>
      </Link>
    </div>
  )
}
