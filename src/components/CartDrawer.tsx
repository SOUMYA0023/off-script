import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import ProductArt from './ProductArt'

const FREE_SHIP = 499

export default function CartDrawer() {
  const { lines, isOpen, close, setQty, remove, subtotal } = useCart()
  const remaining = Math.max(0, FREE_SHIP - subtotal)

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/60 transition ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
      />
      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-ink-2 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-cream/10 p-6">
          <h2 className="font-display text-2xl uppercase">Your Cart</h2>
          <button onClick={close} className="font-display uppercase hover:text-flame">
            Close
          </button>
        </div>

        {lines.length > 0 && (
          <div className="border-b border-cream/10 px-6 py-3 text-sm">
            {remaining > 0 ? (
              <>Add <b className="text-paper">{formatPrice(remaining)}</b> more for free shipping.</>
            ) : (
              <span className="text-paper">You have unlocked free shipping.</span>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6">
          {lines.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="font-display text-3xl uppercase">Nothing here yet.</p>
                <p className="mt-2 text-cream/60">Your cart is as empty as our script.</p>
                <Link to="/shop" onClick={close} className="btn-primary mt-6">
                  Start Shopping
                </Link>
              </div>
            </div>
          ) : (
            <ul className="space-y-5">
              {lines.map((l) => (
                <li key={l.slug + l.size} className="flex gap-4">
                  <ProductArt product={l.product} className="h-28 w-24 shrink-0 rounded" />
                  <div className="flex flex-1 flex-col">
                    <p className="font-display uppercase leading-tight">{l.product.name}</p>
                    <p className="text-xs text-cream/60">
                      {l.product.type} · {l.size}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-flame">{formatPrice(l.product.price)}</p>
                    <div className="mt-auto flex items-center gap-3">
                      <div className="flex items-center rounded border border-cream/20">
                        <button className="px-3 py-1" onClick={() => setQty(l.slug, l.size, l.qty - 1)} aria-label="Decrease">−</button>
                        <span className="w-6 text-center text-sm">{l.qty}</span>
                        <button className="px-3 py-1" onClick={() => setQty(l.slug, l.size, l.qty + 1)} aria-label="Increase">+</button>
                      </div>
                      <button onClick={() => remove(l.slug, l.size)} className="text-xs text-cream/50 underline hover:text-flame">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-cream/10 p-6">
            <div className="flex justify-between font-display text-xl uppercase">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-cream/50">Taxes and shipping calculated at checkout.</p>
            <button
              className="btn-primary mt-4 w-full"
              onClick={() => alert('Checkout is coming soon. This is a front-end preview.')}
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
