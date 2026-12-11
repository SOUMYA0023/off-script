import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  const [done, setDone] = useState(false)
  return (
    <footer className="border-t border-cream/10 bg-ink-2">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <Logo className="h-20" />
          <p className="mt-4 max-w-sm text-cream/60">
            Merch for people who never stick to the plan. Designed in India, worn everywhere.
          </p>
          <form
            className="mt-6 flex max-w-sm gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              setDone(true)
            }}
          >
            {done ? (
              <p className="text-paper">You are on the list. No spam, only drops.</p>
            ) : (
              <>
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  className="flex-1 rounded-md border border-cream/20 bg-transparent px-4 py-3 text-sm outline-none focus:border-paper"
                />
                <button className="btn-primary px-5 text-base">Join</button>
              </>
            )}
          </form>
        </div>
        <div>
          <h4 className="font-display text-lg uppercase text-flame">Shop</h4>
          <ul className="mt-4 space-y-2 text-cream/70">
            <li><Link to="/shop" className="hover:text-paper">All Products</Link></li>
            <li><Link to="/shop?c=tees" className="hover:text-paper">Tees</Link></li>
            <li><Link to="/shop?c=hoodies" className="hover:text-paper">Hoodies</Link></li>
            <li><Link to="/shop?c=accessories" className="hover:text-paper">Accessories</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg uppercase text-flame">Help</h4>
          <ul className="mt-4 space-y-2 text-cream/70">
            <li><Link to="/about" className="hover:text-paper">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-paper">Contact</Link></li>
            <li><Link to="/contact#faq" className="hover:text-paper">Shipping &amp; Returns</Link></li>
            <li><Link to="/contact#faq" className="hover:text-paper">Size Guide</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 px-5 py-6 text-center text-xs text-cream/40 md:px-10">
        © {new Date().getFullYear()} Off Script. A brand of SS Infinity Tech Solutions. All rights reserved.
      </div>
    </footer>
  )
}
