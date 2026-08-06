import { motion, useReducedMotion } from 'framer-motion'
import { hero, meta } from '../content/site'
import { HeroCanvas } from '../components/HeroCanvas'
import { Marquee } from '../components/Marquee'
import { useTheme } from '../hooks/useTheme'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const { theme } = useTheme()

  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] flex-col items-center justify-end overflow-hidden px-6 pb-0"
    >
      <HeroCanvas theme={theme} />

      {/* Bazil-style hero: one giant hollow headline layered OVER a centered,
          bottom-aligned cutout portrait. The portrait anchors the horizontal
          centre and sits at the bottom of the hero; the heading reads across
          it and fills solid on hover. Below it, the hero tagline marquee. */}
      <div className="relative z-10 flex h-[92svh] w-full items-end justify-center">
        {/* Centered, bottom-aligned cutout portrait. Positioned by its canvas
            centre (horizontally centered), then shifted left so the subject
            reads as visually centred. Anchored to the bottom of the hero. */}
        <motion.div
          className="pointer-events-none absolute bottom-0 left-1/2 z-0"
          style={{ transform: 'translate(-44%, 0)' }}
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={`${import.meta.env.BASE_URL}${meta.avatar}`}
            alt="Portrait of Abhineet"
            className="h-[88svh] w-auto max-w-none object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)]"
            style={{ filter: 'drop-shadow(0 0 50px rgb(var(--glow-a) / 0.3))' }}
          />
        </motion.div>

        {/* Giant hollow headline, centered, layered in front of the portrait.
            Spreads to fill the hero width; fills solid on hover. */}
        <motion.h1
          className="hollow-text pointer-events-auto relative z-10 mx-auto w-[94%] max-w-[1700px] select-none text-center font-display text-[13vw] font-bold leading-[0.86] tracking-[0.02em] sm:text-[10vw] lg:text-[13rem]"
          initial={reduceMotion ? undefined : { opacity: 0, y: -10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="block">Web Developer</span>
          <span className="block">&amp; ML Engineer</span>
        </motion.h1>
      </div>

      {/* Hero tagline marquee — restored. */}
      <div className="relative z-10 w-full">
        <Marquee text={hero.tagline} repeat={4} />
      </div>
    </section>
  )
}

export default Hero
