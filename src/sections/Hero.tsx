import { motion, useReducedMotion } from 'framer-motion'
import { hero, meta } from '../content/site'
import { HeroCanvas } from '../components/HeroCanvas'
import { useTheme } from '../hooks/useTheme'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const { theme } = useTheme()

  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32"
    >
      <HeroCanvas theme={theme} />

      <div className="shell relative z-10 flex min-h-[70svh] flex-col items-center justify-center text-center">
        {/* Bazil-style layered hero: huge headline behind, cutout portrait in front,
            text reading on both sides of the centered avatar. */}
        <motion.h1
          className="pointer-events-none relative z-0 select-none font-display text-[14vw] font-semibold leading-[0.92] tracking-tightest sm:text-[10vw] lg:text-[8.5rem]"
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <span className="block text-[rgb(var(--text-primary))]">DEMYSTIFYING</span>
          <span className="block text-[rgb(var(--text-primary))]">AI</span>
        </motion.h1>

        {/* Centered cutout portrait, layered in front of the headline. */}
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          initial={reduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={meta.avatar}
            alt="Portrait of Abhineet"
            onError={(e) => {
              // Until the real transparent cutout is dropped into /public, hide
              // the broken image so the layered headline still reads cleanly.
              ;(e.currentTarget as HTMLImageElement).style.display = 'none'
            }}
            className="h-[58svh] w-auto max-w-none object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)]"
            style={{ filter: 'drop-shadow(0 0 40px rgb(var(--glow-a) / 0.25))' }}
          />
        </motion.div>

        <motion.p
          className="eyebrow relative z-20 mt-6"
          initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          {hero.eyebrow}
        </motion.p>

        <motion.p
          className="relative z-20 mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          {hero.subheading}
        </motion.p>

        <motion.div
          className="relative z-20 mt-9 flex flex-wrap items-center justify-center gap-3"
          initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href={hero.primaryCta.href}
            className="btn-primary group"
            style={{ backgroundColor: 'rgb(var(--text-primary))', color: 'rgb(var(--surface))' }}
          >
            {hero.primaryCta.label}
          </a>
          <a
            href={hero.secondaryCta.href}
            className="inline-flex items-center rounded-full border px-7 py-3.5 text-sm font-medium transition-colors duration-300 hover:border-[rgb(var(--glow-a)/0.6)]"
            style={{ borderColor: 'rgb(var(--hairline) / 0.18)' }}
          >
            {hero.secondaryCta.label}
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
