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
            <li key={entry.role} className="experience-entry">
              <details className="experience-disclosure">
                <summary>
                  <div>
                    <h3 className="font-bold tracking-tight">{entry.role}</h3>
                    <p className="mt-1 text-muted">{entry.organization}</p>
                    <span className="experience-toggle">
                      <span className="view-more-label">View more</span>
                      <span className="view-less-label">View less</span>
                      <svg className="view-more-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M12 4v15m-6-6 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                  <img src={`${import.meta.env.BASE_URL}${entry.logo}`} alt="" className="leadership-logo" loading="lazy" />
                </summary>
                <div className="experience-expanded">
                  <div>
                    <h4>{entry.projectName}</h4>
                    <p className="mt-2 text-muted">{entry.period} · {entry.location}</p>
                  </div>
                  <div>
                    <ul className="experience-description">
                      {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                    <img src={`${import.meta.env.BASE_URL}${entry.projectImage}`} alt={`${entry.projectName} preview`} className="experience-preview" loading="lazy" />
                    <div className="project-links" aria-label={`${entry.projectName} links`}>
                      {entry.demo && <a className="project-badge-link" href={entry.demo} target="_blank" rel="noopener noreferrer"><Badge label="Live demo" /></a>}
                      {entry.repository && <a className="project-badge-link" href={entry.repository} target="_blank" rel="noopener noreferrer"><Badge label="GitHub" /></a>}
                    </div>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
