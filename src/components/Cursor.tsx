import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * Bazil-style custom cursor: a small dot that tracks the pointer 1:1, plus a
 * larger ring that lags behind with a lerp (the "trail"). Hidden on touch
 * devices and when the user prefers reduced motion — native cursor takes over.
 * White strokes have a dark outline for visibility on light surfaces.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const color = '#ffffff'

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    if (isTouch || reducedMotion) {
      setEnabled(false)
      return
    }
    setEnabled(true)
    document.documentElement.style.cursor = 'none'

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ring = { x: mouse.x, y: mouse.y }
    let raf = 0

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`
      }
      const el = e.target as HTMLElement
      setHovering(!!el.closest('a, button, [data-cursor="hover"]'))
    }

    const loop = () => {
      ring.x += (mouse.x - ring.x) * 0.18
      ring.y += (mouse.y - ring.y) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
      document.documentElement.style.cursor = ''
    }
  }, [reducedMotion])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2.5 w-2.5 rounded-full"
        style={{
          backgroundColor: color,
          border: '1px solid #292524',
          boxShadow: '0 0 2px 1px #29252466',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[100] rounded-full border-2 transition-[width,height,opacity] duration-300 ${
          hovering ? 'h-16 w-16 opacity-100' : 'h-11 w-11 opacity-80'
        }`}
        style={{
          borderColor: color,
          boxShadow: '0 0 0 1px #292524, inset 0 0 0 1px #292524',
        }}
      />
    </>
  )
}

export default Cursor
