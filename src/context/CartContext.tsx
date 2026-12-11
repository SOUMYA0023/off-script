import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getProduct, type Product } from '../data/products'

export interface CartLine {
  slug: string
  size: string
  qty: number
}

interface CartState {
  lines: (CartLine & { product: Product })[]
  count: number
  subtotal: number
  isOpen: boolean
  open: () => void
  close: () => void
  add: (slug: string, size: string, qty?: number) => void
  setQty: (slug: string, size: string, qty: number) => void
  remove: (slug: string, size: string) => void
}

const CartContext = createContext<CartState | null>(null)
const KEY = 'offscript-cart'

// Front-end only cart kept in localStorage. Swap for a real backend/checkout later.
export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<CartLine[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? '[]')
    } catch {
      return []
    }
  })
  const [isOpen, setOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(raw))
  }, [raw])

  const value = useMemo<CartState>(() => {
    const lines = raw
      .map((l) => ({ ...l, product: getProduct(l.slug)! }))
      .filter((l) => l.product)
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      add: (slug, size, qty = 1) => {
        setRaw((prev) => {
          const hit = prev.find((l) => l.slug === slug && l.size === size)
          if (hit) return prev.map((l) => (l === hit ? { ...l, qty: l.qty + qty } : l))
          return [...prev, { slug, size, qty }]
        })
        setOpen(true)
      },
      setQty: (slug, size, qty) =>
        setRaw((prev) =>
          qty <= 0
            ? prev.filter((l) => !(l.slug === slug && l.size === size))
            : prev.map((l) => (l.slug === slug && l.size === size ? { ...l, qty } : l)),
        ),
      remove: (slug, size) => setRaw((prev) => prev.filter((l) => !(l.slug === slug && l.size === size))),
    }
  }, [raw, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
