import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Marquee from '../components/Marquee'
import ProductArt from '../components/ProductArt'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

// Placeholder photography (random stock via picsum.photos). Replace with real shoot images later.
const img = (seed: string, w: number, h: number) => `https://picsum.photos/seed/${seed}/${w}/${h}`

// Placeholder reviews. Replace with real customer quotes after launch.
const REVIEWS = [
  { quote: 'I bought one tee. Now my whole wardrobe has no plan either.', name: 'Aarav K.' },
  { quote: 'Wore the hoodie to a pitch meeting. Got the funding. Coincidence? Probably.', name: 'Meera S.' },
  { quote: 'The fit is so good I forgot what I was supposed to say. Very on brand.', name: 'Kabir R.' },
  { quote: 'Heavy fabric, loud prints, zero regrets. Already eyeing drop 02.', name: 'Ananya P.' },
]

const DROPS = [
  { no: '04', title: 'Behind the seams: how Drop 01 was made', seed: 'offscript-studio' },
  { no: '03', title: 'Street test: wearing Off Script for a week', seed: 'offscript-street' },
  { no: '02', title: 'Colour stories: flame, paper and ink', seed: 'offscript-colour' },
  { no: '01', title: 'Why we started Off Script', seed: 'offscript-origin' },
]

function Hero() {
  return (
    <section className="grain relative flex h-svh max-h-[1000px] min-h-[600px] items-end justify-center overflow-hidden">
      <img
        src={img('offscript-hero', 1920, 1200)}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-60 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
      <div className="relative z-10 px-5 pb-20 text-center">
        <img
          src="/brand/front-3d.webp"
          alt="Off Script"
          className="animate-float mx-auto mb-6 w-64 drop-shadow-[0_30px_40px_rgba(0,0,0,0.7)] md:w-96"
        />
        <p className="mb-3 font-display text-sm uppercase tracking-[0.4em] text-paper">Drop 01 is live</p>
        <h1 className="font-display text-6xl uppercase leading-[0.9] md:text-8xl lg:text-9xl">
          Wear the <span className="text-flame">Unplanned</span>
        </h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/shop" className="btn-primary">Get Yours</Link>
          <a href="#drop" className="btn-ghost">See the Drop</a>
        </div>
      </div>
    </section>
  )
}

function Tape() {
  return (
    <section className="relative h-48 overflow-hidden md:h-56">
      <Marquee
        className="absolute top-12 left-[-5%] w-[110%] -rotate-3 bg-flame py-3 font-display text-3xl uppercase text-cream md:text-5xl"
        items={['No Script', 'No Rules', 'Off Script']}
        separator="✦"
      />
      <Marquee
        reverse
        className="absolute top-24 left-[-5%] w-[110%] rotate-2 bg-paper py-3 font-display text-3xl uppercase text-ink md:top-28 md:text-5xl"
        items={['Just Vibes', 'Unrehearsed', 'Improv Only']}
        separator="✦"
      />
    </section>
  )
}

function Drop() {
  return (
    <section id="drop" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-20 md:px-10">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-6xl uppercase text-flame md:text-7xl">Drop 01</h2>
        <p className="mt-4 text-cream/70">
          The first collection from Off Script. Heavyweight fits, loud prints and a strict policy of never reading
          the instructions. Will it change your life? Unclear. Will it start conversations? Absolutely.
        </p>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
        {products.slice(0, 6).map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
      <div className="mt-14 text-center">
        <Link to="/shop" className="btn-primary">View All</Link>
      </div>
    </section>
  )
}

function Categories() {
  const tiles = [
    { label: 'Tees', to: '/shop?c=tees', slug: 'off-script-logo-tee', bg: 'bg-flame' },
    { label: 'Hoodies', to: '/shop?c=hoodies', slug: 'unrehearsed-hoodie', bg: 'bg-paper' },
    { label: 'Accessories', to: '/shop?c=accessories', slug: 'winging-it-tote', bg: 'bg-ink-2' },
  ]
  return (
    <section className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-3 md:px-10">
      {tiles.map((t) => {
        const p = products.find((x) => x.slug === t.slug)!
        return (
          <Link key={t.label} to={t.to} className={`group relative block aspect-[4/5] overflow-hidden rounded-lg ${t.bg}`}>
            <ProductArt
              product={p}
              className="absolute inset-0 h-full w-full scale-90 opacity-90 mix-blend-normal transition duration-500 group-hover:scale-100 [&>rect:first-of-type]:opacity-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
            <span className="absolute bottom-6 left-6 font-display text-4xl uppercase text-cream transition group-hover:text-paper">
              {t.label} →
            </span>
          </Link>
        )
      })}
    </section>
  )
}

function TheMark() {
  const views = [
    { src: '/brand/three-quarter-left.webp', label: '3/4 Left' },
    { src: '/brand/isometric.webp', label: 'Isometric' },
    { src: '/brand/three-quarter-right.webp', label: '3/4 Right' },
  ]
  return (
    <section className="relative overflow-hidden px-5 py-24 md:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,58,37,0.18),transparent_65%)]" />
      <div className="relative mx-auto max-w-6xl text-center">
        <p className="font-display uppercase tracking-[0.3em] text-paper">The Mark</p>
        <h2 className="mt-2 font-display text-5xl uppercase md:text-7xl">
          Torn from the <span className="text-flame">script.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-cream/70">
          A ripped notebook page, a scribbled-out plan and a crown for whoever wings it best. Every angle says the
          same thing: we don't do rehearsals.
        </p>
        <div className="mt-14 grid items-center gap-10 md:grid-cols-3">
          {views.map((v, i) => (
            <figure key={v.label} className="group">
              <img
                src={v.src}
                alt={`Off Script logo, ${v.label} view`}
                className="animate-float mx-auto w-full max-w-xs transition duration-500 group-hover:scale-110"
                style={{ animationDelay: `${i * 0.6}s` }}
              />
              <figcaption className="mt-4 font-display text-sm uppercase tracking-[0.3em] text-cream/40">{v.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % REVIEWS.length), 6000)
    return () => clearInterval(t)
  }, [])
  const r = REVIEWS[i]
  const go = (d: number) => setI((n) => (n + d + REVIEWS.length) % REVIEWS.length)

  return (
    <section className="px-5 py-24 md:px-10">
      <h2 className="text-center font-display text-5xl uppercase text-flame md:text-6xl">What People Say</h2>
      <div className="mx-auto mt-12 flex max-w-4xl items-center gap-4">
        <button onClick={() => go(-1)} className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-flame text-ink" aria-label="Previous review">‹</button>
        <figure key={i} className="flex-1 -rotate-1 rounded-md bg-paper p-8 text-ink shadow-2xl md:p-12">
          <blockquote className="font-display text-3xl uppercase leading-tight md:text-4xl">“{r.quote}”</blockquote>
          <figcaption className="mt-8 flex items-center justify-between">
            <span className="font-display uppercase">{r.name}</span>
            <span className="text-xs text-ink/50">{i + 1} / {REVIEWS.length}</span>
          </figcaption>
        </figure>
        <button onClick={() => go(1)} className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-flame text-ink" aria-label="Next review">›</button>
      </div>
    </section>
  )
}

function Stories() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 md:px-10">
      <h2 className="text-center font-display text-5xl uppercase text-flame md:text-6xl">Off The Record</h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-cream/60">Stories, shoots and chaos from behind the scenes.</p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {DROPS.map((d) => (
          <article key={d.no} className="group relative overflow-hidden rounded-lg">
            <img src={img(d.seed, 900, 520)} alt="" className="aspect-video w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <span className="font-display text-paper">#{d.no}</span>
              <h3 className="mt-1 font-display text-2xl uppercase leading-tight">{d.title}</h3>
              <span className="mt-2 inline-block font-display text-sm uppercase text-flame">[ Coming soon ]</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Tape />
      <Drop />
      <Categories />
      <TheMark />
      <Reviews />
      <Stories />
    </>
  )
}
