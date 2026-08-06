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
      className="grain relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-28 text-center sm:pt-32"
    >
      <HeroCanvas theme={theme} />

      {/* Stacked hero: headline ABOVE, cutout avatar CENTERED on the page,
          supporting text BELOW. The avatar container is flex-1 so the portrait
          always anchors the vertical centre regardless of viewport height. */}
      <div className="relative z-10 flex min-h-[74svh] w-full flex-col items-center justify-between">
        {/* ── text above: headline ── */}
        <motion.h1
          className="mx-auto w-[78%] max-w-[1500px] select-none font-display text-[16vw] font-semibold leading-[0.9] tracking-tightest sm:text-[12vw] lg:text-[10rem]"
          initial={reduceMotion ? undefined : { opacity: 0, y: -12 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="block text-[rgb(var(--text-primary))]">Web Developer</span>
          <span className="block text-[rgb(var(--text-primary))]">&amp; ML Engineer</span>
        </motion.h1>

        {/* ── avatar: true centre of the page ── */}
        <motion.div
          className="flex flex-1 items-center justify-center py-4"
          initial={reduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={`${import.meta.env.BASE_URL}${meta.avatar}`}
            alt="Portrait of Abhineet"
            className="h-[46svh] w-auto max-w-full object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)]"
            style={{ filter: 'drop-shadow(0 0 50px rgb(var(--glow-a) / 0.3))' }}
          />
        </motion.div>

        {/* ── text below: eyebrow + subheading + CTAs ── */}
        <div className="flex flex-col items-center">
          <motion.p
            className="eyebrow"
            initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            {hero.eyebrow}
          </motion.p>

          <motion.p
            className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          >
            {hero.subheading}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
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
      </div>
    </section>
  )
}

export default Hero
