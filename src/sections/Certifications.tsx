import { certifications } from '../content/site'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Certifications() {
  return (
    <section id="certifications" className="section-shell" aria-labelledby="certifications-heading">
      <div className="shell">
        <SectionHeading title={certifications.heading} id="certifications-heading" />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.items.map((cert, index) => (
            <Reveal as="li" key={cert.title} delay={index * 0.06}>
              <div className="card h-full p-7 transition-colors duration-300 hover:border-[rgb(var(--glow-a)/0.4)]" style={{ backgroundColor: 'rgb(var(--surface-raised) / 0.45)' }}>
                <h3 className="display-heading text-xl leading-snug sm:text-2xl">{cert.title}</h3>
                <p className="mt-2 text-sm text-muted">{cert.issuer}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Certifications
