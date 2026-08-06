import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import type { Theme } from '../hooks/useTheme'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface HeroCanvasProps {
  theme: Theme
}

/**
 * Mounts the React Three Fiber hero scene lazily, only once the hero is near the
 * viewport, and keeps it mounted while visible. The IntersectionObserver watches
 * the always-present outer container (NOT the conditional canvas wrapper) so the
 * canvas actually gets a chance to mount.
 */
export function HeroCanvas({ theme }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting)
        setMounted(visible)
      },
      { rootMargin: '200px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {mounted && (
        <div className="absolute inset-0">
          <LazyHeroScene theme={theme} reducedMotion={reducedMotion} />
        </div>
      )}
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: 'linear-gradient(to bottom, transparent, rgb(var(--surface)))' }}
      />
    </div>
  )
}

const LazyHeroScene = lazyLoadHero()

function lazyLoadHero() {
  const Lazy = lazy(() => import('../three/HeroScene').then((m) => ({ default: m.HeroScene })))
  return function Wrapper(props: { theme: Theme; reducedMotion: boolean }) {
    return (
      <Suspense fallback={null}>
        <Lazy {...props} />
      </Suspense>
    )
  }
}

export default HeroCanvas
