import { Hero } from '../sections/Hero'
import { Marquee } from '../components/Marquee'
import { Reveal } from '../components/Reveal'
import { Link } from 'react-router-dom'
import { PageTransition } from '../components/PageTransition'

/**
 * Home: Bazil-style layered hero (silk + centered cutout) followed by a
 * marquee band and condensed previews that link deeper into the site.
 */
export function Home() {
  return (
    <PageTransition variant="home">
      <Hero />
      <Marquee text="Demystifying AI by wrapping it in deterministic code." repeat={4} />

      <section className="section-shell">
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            <Link
              to="/work"
              className="card-hover group rounded-2xl border p-8"
              style={{ borderColor: 'rgb(var(--hairline) / 0.12)', backgroundColor: 'rgb(var(--surface-raised) / 0.55)' }}
            >
              <p className="eyebrow">Selected work</p>
              <h3 className="mt-3 font-display text-3xl tracking-tightest">Projects & leadership</h3>
              <p className="mt-3 text-muted">Real-time systems, ML platforms, civic tooling.</p>
            </Link>
            <Link
              to="/about"
              className="card-hover group rounded-2xl border p-8"
              style={{ borderColor: 'rgb(var(--hairline) / 0.12)', backgroundColor: 'rgb(var(--surface-raised) / 0.55)' }}
            >
              <p className="eyebrow">About</p>
              <h3 className="mt-3 font-display text-3xl tracking-tightest">Who I am</h3>
              <p className="mt-3 text-muted">Performance-obsessed engineer & researcher.</p>
            </Link>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  )
}

export default Home
