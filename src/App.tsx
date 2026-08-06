import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { NavBar } from './components/NavBar'
import { ScrollProgress } from './components/ScrollProgress'
import { ScrollToTop } from './components/ScrollToTop'
import { BackdropCanvas } from './components/BackdropCanvas'
import { Cursor } from './components/Cursor'
import { PageTransitionOverlay, type TransitionStage, type TransitionShape } from './components/PageTransitionOverlay'
import { Home } from './pages/Home'
import { WorkPage } from './pages/Work'
import { AboutPage } from './pages/About'
import { SkillsPage } from './pages/Skills'
import { CertificationsPage } from './pages/Certifications'
import { ContactPage } from './pages/Contact'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // The page only swaps at cover-complete, so the curtain always hides the
  // swap and can never leave the screen stuck black.
  const [displayLocation, setDisplayLocation] = useState(location)
  const [stage, setStage] = useState<TransitionStage>('idle')
  const [shape, setShape] = useState<TransitionShape>(
    location.pathname === '/' ? 'split' : 'glitter',
  )

  useEffect(() => {
    if (location.pathname === displayLocation.pathname) return
    const nextShape: TransitionShape = location.pathname === '/' ? 'split' : 'glitter'
    if (reduceMotion) {
      setDisplayLocation(location)
      return
    }
    setShape(nextShape)
    setStage('cover')
  }, [location, displayLocation, reduceMotion])

  const handleCovered = () => {
    setDisplayLocation(location)
    setStage('reveal')
  }
  // For glitter, the canvas itself swaps the page mid-way (while fully
  // glittered) and then clears; we only update displayLocation here.
  const handleGlitterSwap = () => setDisplayLocation(location)
  const handleRevealed = () => setStage('idle')

  return (
    <>
      {/* Site-wide warm gradient backdrop for non-hero sections (CSS, theme-aware). */}
      <BackdropCanvas theme={theme} />
      <Cursor theme={theme} />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:rounded-full focus:px-5 focus:py-3 focus:text-sm"
        style={{ backgroundColor: 'rgb(var(--text-primary))', color: 'rgb(var(--surface))' }}
      >
        Skip to content
      </a>

      <ScrollProgress />
      <ScrollToTop />
      <NavBar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main" className="relative z-10">
        <AnimatePresence mode="wait">
          <Routes location={displayLocation} key={displayLocation.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Full-screen route transition curtain (split for hero, glitter for the
          rest). Rendered above page content, below the custom cursor. */}
      <PageTransitionOverlay
        stage={stage}
        shape={shape}
        reduceMotion={reduceMotion}
        onCovered={handleCovered}
        onRevealed={handleRevealed}
        onGlitterSwap={handleGlitterSwap}
      />
    </>
  )
}
