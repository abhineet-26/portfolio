import { useRef, useState } from 'react'
import type { Project } from '../content/site'

interface ProjectCardProps {
  project: Project
  index: number
}

/**
 * Metric first, screenshot next, stack, then description — the order a recruiter
 * scans. Hover tracks the pointer for a soft warm spotlight and a 3D tilt.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false })
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setSpot({ x, y, active: true })
    setTilt({
      ry: (x - 50) / 9,
      rx: -(y - 50) / 9,
    })
  }

  const onPointerLeave = () => {
    setSpot((s) => ({ ...s, active: false }))
    setTilt({ rx: 0, ry: 0 })
  }

  return (
    <article
      ref={cardRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-labelledby={`${project.id}-title`}
      className="card-hover group relative isolate overflow-hidden rounded-2xl border p-7 transition-[transform,border-color] duration-500 focus-within:border-[rgb(var(--glow-a)/0.5)] hover:border-[rgb(var(--glow-a)/0.42)] sm:p-9"
      style={{
        borderColor: 'rgb(var(--hairline) / 0.12)',
        backgroundColor: 'rgb(var(--surface-raised) / 0.55)',
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transitionProperty: 'transform, border-color',
        willChange: 'transform',
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgb(var(--glow-a) / 0.16), transparent 62%)`,
        }}
      />

      <div className="flex items-start justify-between gap-6">
        <div>
          <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
          <h3 id={`${project.id}-title`} className="display-heading mt-2 text-3xl sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.tagline}</p>
        </div>

        <div className="shrink-0 text-right">
          <p className="font-display text-4xl leading-none text-gradient sm:text-5xl">{project.metric.value}</p>
          <p className="mt-2 max-w-[10rem] font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.14em] text-muted">
            {project.metric.label}
          </p>
        </div>
      </div>

      <div className="mt-7 overflow-hidden rounded-xl border" style={{ borderColor: 'rgb(var(--hairline) / 0.14)' }}>
        <img
          src={`${import.meta.env.BASE_URL}${project.image}`}
          alt={project.imageAlt}
          loading="lazy"
          className="aspect-[16/8] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>

      <ul aria-label={`${project.name} tech stack`} className="mt-7 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>

      <p className="mt-7 text-base leading-relaxed" style={{ color: 'rgb(var(--text-primary))' }}>
        {project.description}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        <span className="font-medium" style={{ color: 'rgb(var(--text-primary))' }}>
          Impact:{' '}
        </span>
        {project.impact}
      </p>
    </article>
  )
}

export default ProjectCard
