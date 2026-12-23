import { experience } from '../content/site'
import { SectionHeading } from '../components/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="section-shell" aria-labelledby="experience-heading">
      <div className="shell">
        <SectionHeading title={experience.heading} id="experience-heading" />
        <ol className="experience-list">
          {experience.entries.map((entry) => (
            <li key={entry.role} className="experience-row">
              <div>
                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{entry.role}</h3>
                <p className="mt-1 text-muted">{entry.organization}</p>
                <p className="mt-2 text-sm text-muted">{entry.period}</p>
              </div>
              <ul className="space-y-3 text-base leading-relaxed text-muted">
                {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
