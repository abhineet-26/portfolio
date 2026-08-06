import { motion, useScroll, useSpring } from 'framer-motion'

/** Hairline reading-progress indicator pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, rgb(var(--glow-a)), rgb(var(--glow-b)))',
      }}
    />
  )
}
