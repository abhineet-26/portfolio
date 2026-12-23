import { useEffect, useState } from 'react'

/**
 * Site-wide gradient backdrop for all non-hero sections. CSS-only (no WebGL) so
 * it never fights the hero's silk canvas and stays cheap. Warm radial blooms
 * over a deep base, theme-aware via CSS variables. Sits behind all content
 * (negative z-index); the <body> background is transparent so it shows through.
 */
export function BackdropCanvas() {
  // re-mount on theme change so the gradient swaps cleanly between light/dark
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <div
      aria-hidden
      data-backdrop
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {mounted && (
        <div className="page-gradient">
          <span className="page-gradient-bloom page-gradient-bloom-a" />
          <span className="page-gradient-bloom page-gradient-bloom-b" />
          <span className="page-gradient-bloom page-gradient-bloom-c" />
          <span className="page-gradient-bloom page-gradient-bloom-d" />
          <span className="page-gradient-vignette" />
        </div>
      )}
    </div>
  )
}

export default BackdropCanvas
