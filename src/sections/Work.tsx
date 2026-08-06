import { work } from '../content/site'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Work() {
  return (
    <section id="work" className="section-shell" aria-labelledby="work-heading">
      <div className="shell">
        <SectionHeading index="04" eyebrow="Selected work" title={work.heading} id="work-heading" />

        <div className="grid gap-5 lg:grid-cols-2">
          {work.projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.08}
              className={index === 0 ? 'lg:col-span-2' : undefined}
            >
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
