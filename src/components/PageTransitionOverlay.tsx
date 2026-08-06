import { motion, useReducedMotion } from 'framer-motion'

/**
 * Full-screen route transition curtain — sits ON TOP of the page's own entry
 * animation, so it reads as a "transition between pages" rather than the
 * per-page entrance motion (which is unchanged).
 *
 *  - Hero ("/")            -> SPLIT along a diagonal, halves slide OUT.
 *  - Every other route     -> IRIS: a circle closes then opens.
 *
 * The overlay is keyed by pathname inside an AnimatePresence (in App). On
 * navigation the previous overlay covers the screen, then the incoming overlay
 * uncovers it, revealing the new page. pointer-events are disabled so it never
 * blocks interaction. Reduced-motion users get a plain instant fade.
 */

const EASE = [0.65, 0, 0.35, 1] as const
// Slower, smooth transitions (per request). Each phase is this long; the
// cover + uncover sequence runs sequentially via AnimatePresence mode="wait".
const DURATION = 0.95

function SplitCurtain() {
  // Two triangle panels meeting on a diagonal; they slide apart (up-left /
  // down-right) to uncover — outward, like the hero opens.
  return (
    <div className="absolute inset-0">
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'rgb(var(--surface))',
          clipPath: 'polygon(0 0, 100% 0, 0 100%)',
        }}
        initial={{ x: 0, y: 0 }}
        animate={{ x: '-100%', y: '-100%' }}
        exit={{ x: 0, y: 0 }}
        transition={{ duration: DURATION, ease: EASE }}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'rgb(var(--surface))',
          clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
        }}
        initial={{ x: 0, y: 0 }}
        animate={{ x: '100%', y: '100%' }}
        exit={{ x: 0, y: 0 }}
        transition={{ duration: DURATION, ease: EASE }}
      />
      {/* thin glowing seam along the diagonal for a bit of polish */}
      <motion.div
        aria-hidden
        className="absolute left-0 top-0 h-[2px] w-[142%] origin-left -rotate-45"
        style={{ background: 'linear-gradient(90deg, transparent, rgb(var(--glow-a)), transparent)' }}
        initial={{ opacity: 0.9, scaleX: 1 }}
        animate={{ opacity: 0, scaleX: 0 }}
        exit={{ opacity: 0.9, scaleX: 1 }}
        transition={{ duration: DURATION, ease: EASE }}
      />
    </div>
  )
}

function IrisCurtain() {
  // IRIS-OUT: a circle grows from the centre outward, revealing the page
  // radially (aperture opening). 0% = fully covered, 150% = fully revealed.
  return (
    <motion.div
      className="absolute inset-0"
      style={{ background: 'rgb(var(--surface))' }}
      initial={{ clipPath: 'circle(0% at 50% 50%)' }}
      animate={{ clipPath: 'circle(150% at 50% 50%)' }}
      exit={{ clipPath: 'circle(0% at 50% 50%)' }}
      transition={{ duration: DURATION, ease: EASE }}
    />
  )
}

export function PageTransitionOverlay({ pathname }: { pathname: string }) {
  const reduceMotion = useReducedMotion()
  const isHero = pathname === '/'

  if (reduceMotion) {
    return (
      <motion.div
        key={pathname}
        className="pointer-events-none fixed inset-0 z-[80]"
        style={{ background: 'rgb(var(--surface))' }}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        exit={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      />
    )
  }

  return (
    <motion.div
      key={pathname}
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
    >
      {isHero ? <SplitCurtain /> : <IrisCurtain />}
    </motion.div>
  )
}

export default PageTransitionOverlay
