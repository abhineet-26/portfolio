import { motion, useReducedMotion } from 'framer-motion'
import { meta } from '../content/site'
import { HeroCanvas } from '../components/HeroCanvas'
import { useTheme } from '../hooks/useTheme'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const { theme } = useTheme()

  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6"
    >
      <HeroCanvas theme={theme} />

      {/* Bazil-style hero: one giant headline layered OVER a centered cutout
          portrait. The portrait anchors the page centre; the heading reads
          across it, with the portrait peeking out on the sides and below.
          No supporting text — only the heading. */}
      <div className="relative z-10 flex h-[92svh] w-full items-center justify-center">
        {/* Centered cutout portrait. Positioned by its canvas centre, then
            shifted left so the subject reads as visually centred on the page.
            Opacity-only animation so framer-motion doesn't clobber the
            transform used for centering. */}
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 z-0"
          style={{ transform: 'translate(-44%, -50%)' }}
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={`${import.meta.env.BASE_URL}${meta.avatar}`}
            alt="Portrait of Abhineet"
            className="h-[78svh] w-auto max-w-none object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)]"
            style={{ filter: 'drop-shadow(0 0 50px rgb(var(--glow-a) / 0.3))' }}
          />
        </motion.div>

        {/* Giant headline, centered, layered in front of the portrait. */}
        <motion.h1
          className="pointer-events-none relative z-10 mx-auto w-[90%] max-w-[1600px] select-none text-center font-display text-[15vw] font-semibold leading-[0.9] tracking-tightest sm:text-[11vw] lg:text-[10rem]"
          initial={reduceMotion ? undefined : { opacity: 0, y: -10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="block text-[rgb(var(--text-primary))]">Web Developer</span>
          <span className="block text-[rgb(var(--text-primary))]">&amp; ML Engineer</span>
        </motion.h1>
      </div>
    </section>
  )
}

export default Hero
