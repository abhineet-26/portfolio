import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

/**
 * Full-screen route transition curtain — sits ON TOP of the page's own entry
 * animation, so it reads as a "transition between pages" rather than the
 * per-page entrance motion (which is unchanged).
 *
 *  - Hero ("/")            -> SPLIT along a diagonal, halves open OUT.
 *  - Every other route     -> GLITTER: the screen disburses into fine glitter
 *                             particles, the page swaps underneath, then the
 *                             glitter scatters away to reveal the new page.
 *
 * This is a SINGLE persistent element (not keyed, not in its own
 * AnimatePresence), driven by `stage` from App:
 *    'cover'  -> curtain closes over the current page
 *    'reveal' -> curtain opens, revealing the (already-swapped) new page
 *    'idle'   -> open / invisible
 * Because it always finishes on 'reveal'/'idle', the screen can never get
 * stuck black. pointer-events are disabled so it never blocks interaction.
 */

const EASE = [0.65, 0, 0.35, 1] as const
const DURATION = 0.95

export type TransitionShape = 'split' | 'glitter'
export type TransitionStage = 'idle' | 'cover' | 'reveal'

function splitClip(stage: 'cover' | 'reveal') {
  // full rectangle when covering, collapses to a diagonal slit when open
  return stage === 'cover'
    ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
    : 'polygon(0% 0%, 0% 0%, 100% 100%, 100% 100%)'
}

/* ---- Glitter transition: screen disburses into fine glitter, swaps, clears ---- */
function GlitterTransition({
  onSwap,
  onDone,
}: {
  onSwap: () => void
  onDone: () => void
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const swapped = useRef(false)
  const done = useRef(false)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.max(1, w * dpr)
      canvas.height = Math.max(1, h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const colors = ['#E58B58', '#F7BA86', '#EDE6DA', '#ffffff', '#8E67DE', '#ffd9b3']
    const N = Math.round((w * h) / 1700) + 240
    type P = { x: number; y: number; vx: number; vy: number; r: number; c: string; a: number; tw: number }
    const rand = Math.random
    const parts: P[] = []
    for (let i = 0; i < N; i++) {
      parts.push({
        x: rand() * w,
        y: rand() * h,
        vx: (rand() - 0.5) * 0.7 - 0.2,
        vy: (rand() - 0.5) * 0.7 - 0.15,
        r: rand() * 1.9 + 0.5,
        c: colors[(rand() * colors.length) | 0],
        a: rand() * 0.7 + 0.3,
        tw: rand() * 0.05 + 0.015,
      })
    }

    const DUR = 1800
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DUR)
      ctx.clearRect(0, 0, w, h)

      // global coverage: rise to full by 28%, hold, disperse 50%->100%
      let g: number
      if (t < 0.28) g = t / 0.28
      else if (t < 0.5) g = 1
      else g = Math.max(0, 1 - (t - 0.5) / 0.5)

      // swap the page while the screen is fully glittered (hidden)
      if (!swapped.current && t >= 0.45) {
        swapped.current = true
        onSwap()
      }

      const disperse = t > 0.5 ? (t - 0.5) / 0.5 : 0
      for (const p of parts) {
        const speed = 1 + disperse * 7
        p.x += p.vx * speed
        p.y += p.vy * speed + disperse * disperse * 1.4
        if (p.x < -12) p.x = w + 12
        if (p.x > w + 12) p.x = -12
        if (p.y < -12) p.y = h + 12
        if (p.y > h + 12) p.y = -12
        const tw = 0.6 + 0.4 * Math.sin(now * p.tw)
        ctx.globalAlpha = Math.max(0, p.a * tw * g)
        ctx.fillStyle = p.c
        const rr = p.r * (1 + disperse * 1.6)
        ctx.beginPath()
        ctx.arc(p.x, p.y, rr, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        ctx.clearRect(0, 0, w, h)
        if (!done.current) {
          done.current = true
          onDone()
        }
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [onSwap, onDone])

  return (
    <canvas
      ref={ref}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    />
  )
}

export function PageTransitionOverlay({
  stage,
  shape,
  reduceMotion,
  onCovered,
  onRevealed,
  onGlitterSwap,
}: {
  stage: TransitionStage
  shape: TransitionShape
  reduceMotion: boolean
  onCovered: () => void
  onRevealed: () => void
  onGlitterSwap: () => void
}) {
  if (reduceMotion) return null

  if (shape === 'glitter') {
    // Mounted for the whole transition (stage stays 'cover'), so the canvas
    // never unmounts prematurely. It swaps the page mid-way and clears at end.
    if (stage !== 'cover') return null
    return (
      <div className="pointer-events-none fixed inset-0 z-[80]">
        <GlitterTransition onSwap={onGlitterSwap} onDone={onRevealed} />
      </div>
    )
  }

  // split
  const variant = stage === 'cover' ? 'cover' : 'reveal'
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[80]"
      style={{ background: 'rgb(var(--surface))' }}
      initial={variant}
      animate={variant}
      variants={{
        cover: { clipPath: splitClip('cover') },
        reveal: { clipPath: splitClip('reveal') },
      }}
      transition={{ duration: DURATION, ease: EASE }}
      onAnimationComplete={(definition) => {
        if (definition === 'cover') onCovered()
        else if (definition === 'reveal') onRevealed()
      }}
    />
  )
}

export default PageTransitionOverlay
