import { motion, useReducedMotion } from 'framer-motion'
import { hero } from '../content/site'
import { HeroCanvas } from '../components/HeroCanvas'
import type { Theme } from '../hooks/useTheme'

interface HeroProps {
  theme: Theme
}

export function Hero({ theme }: HeroProps) {
  const reduceMotion = useReducedMotion()

  const lineTransition = (index: number) => ({
    duration: 1.1,
    delay: 0.2 + index * 0.14,
    ease: [0.22, 1, 0.36, 1] as const,
  })

  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32"
    >
      <HeroCanvas theme={theme} />

      {/* Warm halo behind the floating portrait for a bloom-like glow (no postprocessing). */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 rounded-full blur-[120px] sm:block"
        style={{ background: 'radial-gradient(circle, rgb(var(--glow-a) / 0.28), transparent 65%)' }}
      />

      <div className="shell relative z-10">
        <motion.p
          className="eyebrow"
          initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {hero.eyebrow}
        </motion.p>

        <h1 className="display-heading mt-7 max-w-5xl text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[5.2rem]">
          <span className="sr-only">{hero.heading}</span>
          {hero.headingLines.map((line, index) => (
            <span key={line} aria-hidden className="block overflow-hidden">
              <motion.span
                className={`block ${index === hero.headingLines.length - 1 ? 'text-gradient' : ''}`}
                initial={reduceMotion ? undefined : { y: '110%' }}
                animate={reduceMotion ? undefined : { y: '0%' }}
                transition={lineTransition(index)}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {hero.subheading}
        </motion.p>

        <motion.div
          className="mt-11 flex flex-wrap items-center gap-3"
          initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href={hero.primaryCta.href}
            className="btn-primary group"
            style={{ backgroundColor: 'rgb(var(--text-primary))', color: 'rgb(var(--surface))' }}
          >
            {hero.primaryCta.label}
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>

          <a
            href={hero.secondaryCta.href}
            className="inline-flex items-center rounded-full border px-7 py-3.5 text-sm font-medium transition-colors duration-300 hover:border-[rgb(var(--glow-a)/0.6)]"
            style={{ borderColor: 'rgb(var(--hairline) / 0.18)' }}
          >
            {hero.secondaryCta.label}
          </a>
        </motion.div>

        <motion.ul
          className="mt-16 flex flex-wrap gap-x-10 gap-y-4"
          initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {hero.credibility.map((item) => (
            <li key={item.value} className="flex flex-col">
              <span className="font-display text-2xl leading-none text-gradient sm:text-3xl">
                {item.value}
              </span>
              <span className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                {item.label}
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

export default Hero
