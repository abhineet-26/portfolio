import { useEffect, useRef, useState } from 'react'

interface TypewriterProps {
  /** Phrases typed in sequence; each is fully typed, then the next replaces it. */
  steps: string[]
  className?: string
  /** ms per character typed */
  typeSpeed?: number
  /** ms per character deleted */
  deleteSpeed?: number
  /** pause after a phrase is fully typed (ms) */
  holdTime?: number
  /** loop the sequence forever */
  loop?: boolean
}

/**
 * Lightweight typewriter: types step 1, holds, deletes it, types step 2, etc.
 * Pure React (no deps). A blinking caret follows the text. Respects reduced
 * motion by rendering the final phrase statically.
 */
export function Typewriter({
  steps,
  className,
  typeSpeed = 70,
  deleteSpeed = 35,
  holdTime = 1100,
  loop = true,
}: TypewriterProps) {
  const [text, setText] = useState('')
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const timers = useRef<number[]>([])
  const clear = () => {
    timers.current.forEach((t) => clearTimeout(t))
    timers.current = []
  }

  useEffect(() => {
    if (reduced) {
      // Show the last step statically for reduced-motion users.
      setText(steps[steps.length - 1])
      return
    }

    let cancelled = false
    const sleep = (ms: number) =>
      new Promise<void>((res) => {
        const t = window.setTimeout(res, ms)
        timers.current.push(t)
      })

    async function run() {
      // initial empty
      setText('')
      let i = 0
      while (!cancelled) {
        const phrase = steps[i]
        // type
        for (let c = 1; c <= phrase.length; c++) {
          if (cancelled) return
          setText(phrase.slice(0, c))
          await sleep(typeSpeed)
        }
        await sleep(holdTime)
        // delete
        for (let c = phrase.length - 1; c >= 0; c--) {
          if (cancelled) return
          setText(phrase.slice(0, c))
          await sleep(deleteSpeed)
        }
        await sleep(350)
        i += 1
        if (i >= steps.length) {
          if (loop) i = 0
          else break
        }
      }
    }

    run()
    return () => {
      cancelled = true
      clear()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <span className={className} aria-label={steps.join(' / ')}>
      <span aria-hidden>{text}</span>
      <span
        aria-hidden
        className="ml-1 inline-block w-[0.1em] translate-y-[-0.05em] animate-pulse border-r-2 border-current"
        style={{ height: '0.9em' }}
      />
    </span>
  )
}

export default Typewriter
