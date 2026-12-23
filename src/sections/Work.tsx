import { work } from '../content/site'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'

export function Work() {
  return (
    <section id="work" className="section-shell" aria-labelledby="work-heading">
      <div className="shell">
        <SectionHeading title={work.heading} id="work-heading" />
        <div className="project-grid">
          {work.projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  )
}

export default Work
