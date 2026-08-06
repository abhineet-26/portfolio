import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'

/**
 * Bazil-style "curtain" transition: on every route change a solid panel snaps
 * over the screen, then opens diagonally (skewed wipe from the top-left) to
 * reveal the new page — like a curtain parting. Hidden on reduced motion.
 */
export function Curtain() {
  const { pathname } = useLocation()

  return (
    <AnimatePresence>
      <motion.div
        key={pathname}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[90]"
        style={{
          backgroundColor: 'rgb(var(--surface))',
          transform: 'skewX(-12deg) scale(1.05)',
          transformOrigin: 'top left',
        }}
        initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
        animate={{
          clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
          transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.05 },
        }}
        exit={{ opacity: 0 }}
      />
    </AnimatePresence>
  )
}

export default Curtain
