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

      {/* Layered hero:
          - "Web Developer" sits BEHIND the avatar's head (z-10, head covers
            its lower-middle).
          - The cutout portrait is centred + bottom-aligned (z-20).
          - "& ML Engineer" sits IN FRONT of the avatar's chest (z-30).
          Each line is a frosted-glass chip with hollow outlined text.
          The hero tagline marquee forms the boundary with the page below. */}
      <div className="relative z-10 h-[92svh] w-full">
        {/* "Web Developer" — behind the head, upper zone. Centred via flex so
            the framer y-animation can't clobber horizontal centring. */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[7%] z-10 flex justify-center text-center"
          initial={reduceMotion ? undefined : { opacity: 0, y: -10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="glass-text font-display text-[14vw] font-bold leading-none tracking-[0.02em] sm:text-[11vw] lg:text-[13rem]">
            Web Developer
          </span>
        </motion.div>

        {/* Centred, bottom-aligned cutout portrait. */}
        <motion.div
          className="pointer-events-none absolute bottom-0 left-1/2 z-20"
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

        {/* "& ML Engineer" — in front of the chest, lower-front zone. */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[48%] z-30 flex justify-center text-center"
          initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          <span className="glass-text font-display text-[14vw] font-bold leading-none tracking-[0.02em] sm:text-[11vw] lg:text-[13rem]">
            &amp; ML Engineer
          </span>
        </motion.div>
      </div>

      {/* Hero tagline marquee — boundary between the hero and the page below. */}
      <div className="relative z-10 w-full">
        <Marquee text={hero.tagline} repeat={4} />
      </div>
    </section>
  )
}

export default Hero
