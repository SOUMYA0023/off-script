import { Link } from 'react-router-dom'

export default function About() {
  return (
    <section className="mx-auto max-w-5xl px-5 pt-40 pb-24 md:px-10">
      <p className="font-display uppercase tracking-[0.3em] text-paper">Our Story</p>
      <h1 className="mt-3 font-display text-6xl uppercase leading-[0.9] md:text-8xl">
        Life doesn't come with a <span className="text-flame">script.</span> Neither do we.
      </h1>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <img src="https://picsum.photos/seed/offscript-about/900/1100" alt="" className="w-full rounded-lg object-cover grayscale" />
        <div className="space-y-5 text-lg leading-relaxed text-cream/80">
          <p>
            Off Script is a streetwear and merch label for people who improvise. The ones who show up without a plan
            and still steal the show.
          </p>
          <p>
            Every drop is built around a feeling: the unplanned detour, the line you never rehearsed, the moment that
            went sideways and became the best part of the day.
          </p>
          <p>
            We make heavyweight, comfortable pieces with loud graphics and quiet quality, designed in India and made
            to be worn hard.
          </p>
          <p className="text-cream/50">Off Script is a brand of SS Infinity Tech Solutions.</p>
          <Link to="/shop" className="btn-primary">Shop the Drop</Link>
        </div>
      </div>
    </section>
  )
}
