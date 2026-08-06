import { About } from '../sections/About'
import { Experience } from '../sections/Experience'
import { PageTransition } from '../components/PageTransition'

export function AboutPage() {
  return (
    <PageTransition variant="about">
      <About />
      <Experience />
    </PageTransition>
  )
}

export default AboutPage
