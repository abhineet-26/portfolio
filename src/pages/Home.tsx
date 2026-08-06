import { Hero } from '../sections/Hero'
import { PageTransition } from '../components/PageTransition'

/**
 * Home: Bazil-style layered hero (silk + centered cutout, heading only) with
 * the Demystifying-AI tagline marquee as the boundary with the page below.
 * Project/About navigation lives inside the hero as side buttons.
 */
export function Home() {
  return (
    <PageTransition variant="home">
      <Hero />
    </PageTransition>
  )
}

export default Home
