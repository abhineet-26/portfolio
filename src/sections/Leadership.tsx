import { leadership } from '../content/site'
import { SectionHeading } from '../components/SectionHeading'

export function Leadership() {
  return (
    <section id="leadership" className="section-shell" aria-labelledby="leadership-heading">
      <div className="shell">
        <SectionHeading title={leadership.heading} id="leadership-heading" />
        <ul className="leadership-list">
          {leadership.entries.map((entry) => (
            <li key={entry.role} className="leadership-row">
              <div>
                <p className="text-sm text-muted">{entry.period}</p>
                <h3 className="mt-2 text-xl font-bold tracking-tight">{entry.role}</h3>
                <p className="mt-1 text-muted">{entry.organization}</p>
                <p className="mt-1 text-muted">{entry.location}</p>
              </div>
              <img
                src={`${import.meta.env.BASE_URL}${entry.logo}`}
                alt={`${entry.organization} logo`}
                className="leadership-logo"
                loading="lazy"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Leadership
