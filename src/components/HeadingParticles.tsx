import type { CSSProperties } from 'react'

export function HeadingParticles() {
  return (
    <span className="heading-particles" aria-hidden="true">
      {Array.from({ length: 24 }, (_, index) => (
        <i
          key={index}
          style={{
            '--particle-index': index,
            '--particle-y': `${10 + (index * 23) % 80}%`,
            '--particle-size': `${4 + (index * 7) % 7}px`,
          } as CSSProperties}
        />
      ))}
    </span>
  )
}
