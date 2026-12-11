import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { categories, products } from '../data/products'

type Sort = 'featured' | 'low' | 'high'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const active = params.get('c') ?? 'all'
  const [sort, setSort] = useState<Sort>('featured')

  const list = useMemo(() => {
    const l = active === 'all' ? products : products.filter((p) => p.category === active)
    if (sort === 'low') return [...l].sort((a, b) => a.price - b.price)
    if (sort === 'high') return [...l].sort((a, b) => b.price - a.price)
    return l
  }, [active, sort])

  return (
    <section className="mx-auto max-w-7xl px-5 pt-40 pb-24 md:px-10">
      <h1 className="text-center font-display text-6xl uppercase text-flame md:text-8xl">Shop All</h1>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-cream/10 py-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setParams(c.id === 'all' ? {} : { c: c.id })}
              className={`rounded-full px-4 py-1.5 font-display text-sm uppercase tracking-wide transition ${
                active === c.id ? 'bg-paper text-ink' : 'border border-cream/20 hover:border-paper'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-cream/70">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded border border-cream/20 bg-ink-2 px-3 py-1.5 text-cream"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>
      <p className="mt-6 text-sm text-cream/50">{list.length} products</p>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 md:gap-x-6">
        {list.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  )
}
