import { NavBar } from './components/NavBar'
import { ScrollProgress } from './components/ScrollProgress'
import { BackdropCanvas } from './components/BackdropCanvas'
import { Cursor } from './components/Cursor'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Experience } from './sections/Experience'
import { Skills } from './sections/Skills'
import { Work } from './sections/Work'
import { Leadership } from './sections/Leadership'
import { Certifications } from './sections/Certifications'
import { Contact } from './sections/Contact'
import { useSectionAnimations } from './hooks/useSectionAnimations'

export default function App() {
  useSectionAnimations()
  return (
    <>
      <BackdropCanvas />
      <Cursor />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:rounded-full focus:px-5 focus:py-3 focus:text-sm"
        style={{ backgroundColor: 'rgb(var(--text-primary))', color: 'rgb(var(--surface))' }}
      >
        Skip to content
      </a>
      <ScrollProgress />
      <NavBar />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Work />
        <Leadership />
        <Certifications />
      </main>
      <Contact />
    </>
  )
}
