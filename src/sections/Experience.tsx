import { experience } from '../content/site'
import { SectionHeading } from '../components/SectionHeading'
import { Badge } from '../components/Badge'

export function Experience() {
  return (
    <section id="experience" className="section-shell" aria-labelledby="experience-heading">
      <div className="shell">
        <SectionHeading title={experience.heading} id="experience-heading" />
        <ol className="experience-list">
          {experience.entries.map((entry) => (
            <li key={entry.role} className="leadership-row experience-entry">
              <div>
                <h3 className="font-bold tracking-tight">{entry.role}</h3>
                <p className="mt-1 text-muted">{entry.organization}</p>
                <p className="mt-2 text-sm text-muted">{entry.period} · {entry.location}</p>
                <ul className="experience-description">
                  {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
                {entry.repository && (
                  <a className="project-badge-link mt-4" href={entry.repository} target="_blank" rel="noopener noreferrer">
                    <Badge label="GitHub" />
                  </a>
                )}
              </div>
              <img
                src={`${import.meta.env.BASE_URL}${entry.logo}`}
                alt={`${entry.organization} logo`}
                className="leadership-logo"
                loading="lazy"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
