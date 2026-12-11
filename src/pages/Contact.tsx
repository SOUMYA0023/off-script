import { useState } from 'react'

const FAQ = [
  { q: 'When will my order ship?', a: 'Orders dispatch within 2 to 4 working days. You will get a tracking link by email and SMS.' },
  { q: 'Do you offer free shipping?', a: 'Yes, free shipping across India on orders above Rs. 499.' },
  { q: 'How do exchanges work?', a: 'Unworn items with tags can be exchanged for a different size within 7 days of delivery.' },
  { q: 'How do your sizes run?', a: 'Our tees and hoodies are oversized. Chest (inches): S 42, M 44, L 46, XL 48, XXL 50. Size down for a regular fit.' },
  { q: 'Do you ship internationally?', a: 'Not yet. International shipping is on the roadmap.' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <section className="mx-auto max-w-5xl px-5 pt-40 pb-24 md:px-10">
      <h1 className="font-display text-6xl uppercase text-flame md:text-8xl">Say Hi</h1>
      <p className="mt-4 max-w-xl text-cream/70">Questions, collabs or just want to rant about your size? Drop us a line.</p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        {sent ? (
          <p className="font-display text-3xl uppercase text-paper">Message received. We'll get back to you, unscripted.</p>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
          >
            {['Name', 'Email'].map((f) => (
              <input
                key={f}
                required
                type={f === 'Email' ? 'email' : 'text'}
                placeholder={f}
                className="w-full rounded-md border border-cream/20 bg-transparent px-4 py-3 outline-none focus:border-paper"
              />
            ))}
            <textarea
              required
              rows={5}
              placeholder="Message"
              className="w-full rounded-md border border-cream/20 bg-transparent px-4 py-3 outline-none focus:border-paper"
            />
            <button className="btn-primary">Send</button>
          </form>
        )}
        <div id="faq" className="scroll-mt-32">
          <h2 className="font-display text-3xl uppercase">FAQ</h2>
          <div className="mt-4 divide-y divide-cream/10 border-y border-cream/10">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  {f.q}
                  <span className="text-flame transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 text-sm text-cream/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
