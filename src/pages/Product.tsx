import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductArt from '../components/ProductArt'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { formatPrice, getProduct, products } from '../data/products'
import NotFound from './NotFound'

const DETAILS = [
  { q: 'Fabric & Fit', a: '100% combed cotton, bio-washed and pre-shrunk. Relaxed oversized fit, so take your usual size for a boxy look or size down for a regular fit.' },
  { q: 'Shipping', a: 'Free shipping across India on orders above Rs. 499. Orders usually dispatch in 2 to 4 working days.' },
  { q: 'Returns & Exchanges', a: 'Easy 7-day size exchanges on unworn items with tags attached.' },
  { q: 'Care', a: 'Machine wash cold, inside out. Do not iron directly on the print. Tumble dry low.' },
]

export default function Product() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  const { add } = useCart()
  const [size, setSize] = useState<string | null>(null)
  const [qty, setQty] = useState(1)
  const [warn, setWarn] = useState(false)

  if (!product) return <NotFound />
  const oneSize = product.sizes.length === 1
  const chosen = oneSize ? product.sizes[0] : size
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4)

  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pt-36 pb-20 md:grid-cols-2 md:px-10">
        <div className="md:sticky md:top-32 md:self-start">
          <ProductArt product={product} className="w-full rounded-lg" />
        </div>
        <div>
          <nav className="text-xs uppercase tracking-wider text-cream/50">
            <Link to="/" className="hover:text-paper">Home</Link> / <Link to="/shop" className="hover:text-paper">Shop</Link> / {product.name}
          </nav>
          {product.badge && (
            <span className="mt-4 inline-block rounded bg-paper px-2 py-1 font-display text-xs uppercase text-ink">{product.badge}</span>
          )}
          <h1 className="mt-3 font-display text-5xl uppercase leading-none md:text-6xl">{product.name}</h1>
          <p className="mt-2 font-display text-xl uppercase text-cream/60">{product.type}</p>
          <p className="mt-6 text-2xl font-semibold text-flame">
            {formatPrice(product.price)}
            {product.compareAt && <span className="ml-3 text-lg text-cream/40 line-through">{formatPrice(product.compareAt)}</span>}
          </p>
          <p className="text-xs text-cream/50">Inclusive of all taxes.</p>
          <p className="mt-6 leading-relaxed text-cream/80">{product.description}</p>

          {!oneSize && (
            <div className="mt-8">
              <div className="flex items-center justify-between">
                <p className="font-display uppercase tracking-wide">Size</p>
                <Link to="/contact#faq" className="text-xs underline text-cream/60 hover:text-paper">Size guide</Link>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSize(s); setWarn(false) }}
                    className={`h-11 min-w-12 rounded-md border px-3 font-display transition ${
                      size === s ? 'border-paper bg-paper text-ink' : 'border-cream/25 hover:border-paper'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {warn && <p className="mt-2 text-sm text-flame">Pick a size first.</p>}
            </div>
          )}

          <div className="mt-8 flex gap-3">
            <div className="flex items-center rounded-md border border-cream/25">
              <button className="px-4 py-3" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
              <span className="w-8 text-center">{qty}</span>
              <button className="px-4 py-3" onClick={() => setQty((q) => q + 1)} aria-label="Increase">+</button>
            </div>
            <button
              className="btn-primary flex-1"
              onClick={() => (chosen ? add(product.slug, chosen, qty) : setWarn(true))}
            >
              Add to Cart
            </button>
          </div>

          <div className="mt-10 divide-y divide-cream/10 border-y border-cream/10">
            {DETAILS.map((d) => (
              <details key={d.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between font-display uppercase tracking-wide">
                  {d.q}
                  <span className="text-flame transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">{d.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-10">
        <h2 className="font-display text-4xl uppercase text-flame">You May Also Like</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {related.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </>
  )
}
