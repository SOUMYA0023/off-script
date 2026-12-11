import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Logo from './Logo'
import Marquee from './Marquee'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop All' },
  { to: '/shop?c=tees', label: 'Tees' },
  { to: '/shop?c=hoodies', label: 'Hoodies' },
  { to: '/shop?c=accessories', label: 'Accessories' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const { count, open } = useCart()
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const loc = useLocation()

  useEffect(() => setMenu(false), [loc])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        <Marquee
          className="bg-paper py-1.5 font-display text-xs uppercase tracking-wider text-ink"
          items={['Free shipping across India over Rs. 499', 'Drop 01 ships soon', 'Made in India']}
        />
        <div
          className={`flex items-center justify-between px-5 py-4 transition md:px-10 ${
            scrolled ? 'bg-ink/90 backdrop-blur' : 'bg-transparent'
          }`}
        >
          <button onClick={() => setMenu(true)} className="font-display text-lg uppercase tracking-wider hover:text-paper">
            Menu
          </button>
          <Link to="/" aria-label="Off Script home">
            <Logo className="h-12 md:h-16 transition hover:scale-105" />
          </Link>
          <button onClick={open} className="font-display text-lg uppercase tracking-wider hover:text-paper">
            Cart{count > 0 && <span className="ml-1 text-flame">({count})</span>}
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-black/60 transition ${menu ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setMenu(false)}
      />
      <nav
        className={`fixed inset-y-0 left-0 z-50 flex w-full max-w-sm flex-col bg-ink-2 p-8 transition-transform duration-300 ${
          menu ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-hidden={!menu}
      >
        <div className="flex items-center justify-between">
          <Logo className="h-12" />
          <button onClick={() => setMenu(false)} className="font-display text-lg uppercase hover:text-flame">
            Close
          </button>
        </div>
        <ul className="mt-12 space-y-4">
          {NAV.map((n) => (
            <li key={n.label}>
              <NavLink to={n.to} className="font-display text-4xl uppercase tracking-wide transition hover:pl-2 hover:text-flame">
                {n.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <p className="mt-auto text-sm text-cream/50">An SS Infinity Tech Solutions brand.</p>
      </nav>
    </>
  )
}
