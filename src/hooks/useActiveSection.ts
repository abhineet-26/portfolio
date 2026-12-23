import { useEffect, useState } from 'react'

/** Track the last section whose start has passed the navigation reading line. */
export function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    let frame = 0

    const update = () => {
      const readingLine = window.innerHeight * 0.35
      const ordered = [...elements].sort(
        (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top,
      )
      let current: string | null = null
      for (const element of ordered) {
        if (element.getBoundingClientRect().top <= readingLine) current = element.id
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = ordered.at(-1)?.id ?? current
      }
      setActiveId(current)
    }

    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        update()
      })
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [ids])

  return activeId
}
