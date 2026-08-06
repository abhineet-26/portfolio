import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

export type PageVariant =
  | 'home'
  | 'work'
  | 'about'
  | 'skills'
  | 'certifications'
  | 'contact'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Six distinct entry animations — one per route — so navigation feels varied
 * but coherent. Hero opens from the centre (both sides, like a curtain parting
 * diagonally); the rest slide / morph / iris in. Speeds are deliberately slow
 * (0.8–0.9s) so the motion is noticeable without feeling busy.
 */
const variants: Record<PageVariant, Variants> = {
  // 1. Hero — parts open from the centre, both sides at once.
  home: {
    initial: { clipPath: 'polygon(50% -20%, 50% -20%, 50% 120%, 50% 120%)', scale: 1.06, opacity: 0 },
    animate: { clipPath: 'polygon(-20% -20%, 120% -20%, 120% 120%, -20% 120%)', scale: 1, opacity: 1 },
    exit: { opacity: 0, scale: 0.98 },
  },
  // 2. Work — slides in from the right.
  work: {
    initial: { x: 80, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -40, opacity: 0 },
  },
  // 3. About — morphs in (scale + de-blur).
  about: {
    initial: { opacity: 0, scale: 0.94, filter: 'blur(14px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, scale: 0.98 },
  },
  // 4. Skills — rises up while de-blurring.
  skills: {
    initial: { y: 60, opacity: 0, filter: 'blur(8px)' },
    animate: { y: 0, opacity: 1, filter: 'blur(0px)' },
    exit: { y: -30, opacity: 0 },
  },
  // 5. Certifications — iris / circle expands from the centre.
  certifications: {
    initial: { clipPath: 'circle(0% at 50% 50%)', opacity: 0 },
    animate: { clipPath: 'circle(150% at 50% 50%)', opacity: 1 },
    exit: { opacity: 0 },
  },
  // 6. Contact — slides in from the left.
  contact: {
    initial: { x: -80, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 40, opacity: 0 },
  },
}

export function PageTransition({
  children,
  variant,
}: {
  children: ReactNode
  variant: PageVariant
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    )
  }

  const v = variants[variant]
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={v} transition={{ duration: 0.85, ease: EASE }}>
      {children}
    </motion.div>
  )
}

export default PageTransition
