import { skills } from '../content/site'
import { SectionHeading } from '../components/SectionHeading'
import { Badge } from '../components/Badge'

export function Skills() {
  return (
    <section id="skills" className="section-shell" aria-labelledby="skills-heading">
      <div className="shell">
        <SectionHeading title={skills.heading} id="skills-heading" />
        <ul className="skills-grid">
          {skills.groups.map((group) => (
            <li key={group.category} className="editorial-cell">
              <h3 className="text-xl font-bold tracking-tight">{group.category}</h3>
              <ul className="badge-list">
                {group.items.map((item) => <li key={item}><Badge label={item} /></li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Skills
