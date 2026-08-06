import { motion } from 'framer-motion'

/**
 * Full-screen route transition curtain — sits ON TOP of the page's own entry
 * animation, so it reads as a "transition between pages" rather than the
 * per-page entrance motion (which is unchanged).
 *
 *  - Hero ("/")            -> SPLIT along a diagonal, halves open OUT.
 *  - Every other route     -> IRIS: a circle opens OUT from the centre.
 *
 * This is a SINGLE persistent element (not keyed, not in its own
 * AnimatePresence), driven by `stage` from App:
 *    'cover'  -> curtain closes over the current page
 *    'reveal' -> curtain opens, revealing the (already-swapped) new page
 *    'idle'   -> open / invisible
 * Because it always finishes on 'reveal' (open), the screen can never get
 * stuck black. pointer-events are disabled so it never blocks interaction.
 */

const EASE = [0.65, 0, 0.35, 1] as const
const DURATION = 0.95

export type TransitionShape = 'split' | 'iris'
export type TransitionStage = 'idle' | 'cover' | 'reveal'

function clipFor(shape: TransitionShape, stage: 'cover' | 'reveal') {
  if (shape === 'iris') {
    return stage === 'cover'
      ? 'circle(0% at 50% 50%)'
      : 'circle(150% at 50% 50%)'
  }
  // split: full rectangle when covering, collapses to a diagonal slit when open
  return stage === 'cover'
    ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
    : 'polygon(0% 0%, 0% 0%, 100% 100%, 100% 100%)'
}

export function PageTransitionOverlay({
  stage,
  shape,
  reduceMotion,
  onCovered,
  onRevealed,
}: {
  stage: TransitionStage
  shape: TransitionShape
  reduceMotion: boolean
  onCovered: () => void
  onRevealed: () => void
}) {
  if (reduceMotion) return null

  const variant = stage === 'cover' ? 'cover' : 'reveal'

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[80]"
      style={{ background: 'rgb(var(--surface))' }}
      initial={variant}
      animate={variant}
      variants={{
        cover: { clipPath: clipFor(shape, 'cover') },
        reveal: { clipPath: clipFor(shape, 'reveal') },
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
