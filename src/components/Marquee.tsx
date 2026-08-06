import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * Infinite horizontal marquee (Bazil-style "show me what you got" band).
 * Duplicates content for a seamless loop. Honors reduced motion (static).
 */
export function Marquee({
  text,
  repeat = 4,
}: {
  text: string
  repeat?: number
}) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y py-6"
      style={{ borderColor: 'rgb(var(--hairline) / 0.1)' }}
    >
      <div
        className={`flex w-max gap-10 whitespace-nowrap ${
          reducedMotion ? '' : 'animate-[marquee_22s_linear_infinite]'
        }`}
      >
        {Array.from({ length: repeat * 2 }).map((_, i) => (
          <span
            key={i}
            className="font-display text-3xl tracking-tightest sm:text-5xl"
            style={{ color: 'rgb(var(--text-primary))' }}
          >
            {text}
            <span className="mx-6 text-[rgb(var(--glow-a))]">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
