import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="grid min-h-svh place-items-center px-5 text-center">
      <div>
        <p className="font-display text-9xl text-flame">404</p>
        <h1 className="mt-2 font-display text-4xl uppercase">This page went off script.</h1>
        <Link to="/" className="btn-primary mt-8">Back Home</Link>
      </div>
    </section>
  )
}
