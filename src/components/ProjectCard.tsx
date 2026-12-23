import type { Project } from '../content/site'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-feature" aria-labelledby={`${project.id}-title`}>
      <div className="project-image">
        <img
          src={`${import.meta.env.BASE_URL}${project.image}`}
          alt={project.imageAlt}
          loading="lazy"
        />
      </div>
      <div className="project-details">
        <div className="flex items-baseline justify-between gap-4">
          <h3 id={`${project.id}-title`} className="text-2xl font-bold tracking-tight">{project.name}</h3>
          <p className="shrink-0 text-sm font-semibold" style={{ color: 'rgb(var(--accent-text))' }}>
            {project.metric.value}
          </p>
        </div>
        <p className="mt-1 text-sm text-muted">{project.tagline}</p>
        <p className="mt-5 text-base leading-relaxed">{project.description}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.impact}</p>
        <p className="mt-4 text-xs text-muted">{project.metric.label}</p>
        <ul aria-label={`${project.name} technologies`} className="inline-list mt-4 text-sm text-muted">
          {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
      </div>
    </article>
  )
}

export default ProjectCard
