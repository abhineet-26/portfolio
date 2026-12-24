import type { Project } from '../content/site'
import { Badge } from './Badge'

function ProjectLink({ href, label }: { href: string | null; label: string }) {
  return href ? (
    <a className="project-badge-link" href={href} target="_blank" rel="noopener noreferrer"><Badge label={label} /></a>
  ) : (
    <span aria-disabled="true" title="Link coming soon"><Badge label={label} soon /></span>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-feature" aria-labelledby={`${project.id}-title`}>
      <div className="project-image">
        {project.image ? (
          <img src={`${import.meta.env.BASE_URL}${project.image}`} alt={project.imageAlt} loading="lazy" />
        ) : (
          <div className="project-placeholder" aria-label={project.imageAlt}>
            <span>Project preview</span>
            <strong>{project.name}</strong>
            <small>Image coming soon</small>
          </div>
        )}
      </div>
      <div className="project-details">
        <h3 id={`${project.id}-title`} className="text-2xl font-bold tracking-tight">{project.name}</h3>
        <p className="mt-1 text-sm text-muted">{project.tagline} · {project.status}</p>
        <p className="project-summary">{project.summary}</p>
        <details className="project-disclosure">
          <summary>
            <span className="view-more-label">View more</span>
            <span className="view-less-label">View less</span>
            <svg className="view-more-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 4v15m-6-6 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <div className="project-expanded">
            <p>{project.description}</p>
            <p className="text-muted">{project.impact}</p>
            <p className="project-metric">{project.metric.value} {project.metric.label}</p>
            <ul aria-label={`${project.name} technologies`} className="inline-list text-muted">
              {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
          </div>
        </details>
        <div className="project-links" aria-label={`${project.name} links`}>
          <ProjectLink href={project.links.demo} label="Live demo" />
          <ProjectLink href={project.links.repository} label="GitHub" />
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
