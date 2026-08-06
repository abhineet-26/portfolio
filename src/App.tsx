import { NavBar } from './components/NavBar'
import { ScrollProgress } from './components/ScrollProgress'
import { BackdropCanvas } from './components/BackdropCanvas'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Experience } from './sections/Experience'
import { Work } from './sections/Work'
import { Certifications } from './sections/Certifications'
import { Leadership } from './sections/Leadership'
import { Contact } from './sections/Contact'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      {/* Site-wide warm gradient backdrop for non-hero sections (CSS, theme-aware). */}
      <BackdropCanvas theme={theme} />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:rounded-full focus:px-5 focus:py-3 focus:text-sm"
        style={{ backgroundColor: 'rgb(var(--text-primary))', color: 'rgb(var(--surface))' }}
      >
        Skip to content
      </a>

      <ScrollProgress />
      <NavBar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main" className="relative z-10">
        <Hero theme={theme} />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Certifications />
        <Leadership />
      </main>

      <Contact />
    </>
  )
}
