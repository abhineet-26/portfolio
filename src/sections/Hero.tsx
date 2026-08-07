import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { hero, meta } from '../content/site'
import { HeroCanvas } from '../components/HeroCanvas'
import { Marquee } from '../components/Marquee'
import { Link } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const { theme } = useTheme()

  // Cursor parallax for the avatar: shifts up to ~8px horizontally and ~5px
  // vertically toward the pointer, eased with a lerp for smoothness.
  const [parallax, setParallax] = useState({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const rafId = useRef(0)

  useEffect(() => {
    if (reduceMotion) return
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1 // -1..1
      const ny = (e.clientY / window.innerHeight) * 2 - 1 // -1..1
      target.current = { x: nx * 8, y: ny * 5 }
    }
    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08
      current.current.y += (target.current.y - current.current.y) * 0.08
      setParallax({ x: current.current.x, y: current.current.y })
      rafId.current = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', onMove)
    rafId.current = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(rafId.current)
    }
  }, [reduceMotion])

  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] flex-col items-center justify-end overflow-hidden px-6 pb-0"
    >
      <HeroCanvas theme={theme} />

      {/* Layered hero:
          - "Web Developer" sits BEHIND the avatar (z-10). The opaque cutout
            naturally hides the text where they overlap, so it reads as
            transparent over the avatar.
          - The cutout portrait is centred + bottom-aligned (z-20).
          - "& ML Engineer" sits IN FRONT of the avatar's chest (z-30).
          - Side buttons (Projects / About) flank the avatar.
          Both lines are filled white (hover -> black). The tagline marquee
          forms the boundary with the page below. */}
      <div className="relative z-10 h-[92svh] w-full">
        {/* "Web Developer" — behind the head, bottom tip just above the eyes. */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-[calc(55%+20px)] z-10 flex justify-center text-center"
          initial={reduceMotion ? undefined : { opacity: 0, y: -10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="glass-text font-sf text-[12vw] font-extrabold leading-none tracking-[-0.08em] whitespace-nowrap sm:text-[9.5vw] lg:text-[11rem]">
            Web Developer
          </span>
        </motion.div>

        {/* Centred, bottom-aligned cutout portrait (parallax-follows-cursor).
            The relative wrapper shrink-wraps the image so the side buttons can
            sit exactly ~5px from its left/right edges at any screen size. */}
        <motion.div
          className="pointer-events-none absolute bottom-0 left-1/2 z-20"
          style={{
            transform: `translate(-44%, 0) translate(${parallax.x}px, ${parallax.y}px)`,
          }}
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="relative"
            style={{ transform: 'scale(1.18)', transformOrigin: 'bottom center' }}
          >
            <img
              src={`${import.meta.env.BASE_URL}${meta.avatar}`}
              alt="Portrait of Abhineet"
              className="h-[88svh] w-auto max-w-none object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)]"
              style={{ filter: 'drop-shadow(0 0 50px rgb(var(--glow-a) / 0.3))' }}
            />
            {/* Side navigation buttons: flush (0px) against the cutout edges. */}
            <Link
              to="/work"
              className="group pointer-events-auto absolute bottom-[calc(18%-40px)] right-full mr-[-10px] z-40 flex items-center gap-2 rounded-full px-[34px] py-[22px] text-[1.25rem] font-semibold shadow-lg transition-colors duration-300 hover:bg-white/90"
              style={{ backgroundColor: '#ffffff', color: '#0b0e1a', transform: 'scale(0.847)' }}
            >
              <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
              Projects
            </Link>
            <Link
              to="/about"
              className="group pointer-events-auto absolute bottom-[calc(18%-40px)] left-full ml-[-10px] z-40 flex items-center gap-2 rounded-full px-[34px] py-[22px] text-[1.25rem] font-semibold shadow-lg transition-colors duration-300 hover:bg-white/90"
              style={{ backgroundColor: '#ffffff', color: '#0b0e1a', transform: 'scale(0.847)' }}
            >
              About
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </motion.div>

        {/* "& ML Engineer" — in front of the chest, lower-front zone. */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[calc(50%+20px)] z-30 flex justify-center text-center"
          initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          <span className="glass-text font-sf text-[12vw] font-extrabold leading-none tracking-[-0.08em] whitespace-nowrap sm:text-[9.5vw] lg:text-[11rem]">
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
