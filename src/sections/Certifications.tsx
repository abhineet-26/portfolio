import { certifications } from '../content/site'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Certifications() {
  return (
    <section id="certifications" className="section-shell" aria-labelledby="certifications-heading">
      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow="Credentials"
          title={certifications.heading}
          id="certifications-heading"
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.items.map((cert, index) => (
            <Reveal as="li" key={cert.title} delay={index * 0.06}>
              <div
                className="card-hover group h-full rounded-2xl border p-7 transition-colors duration-500 hover:border-[rgb(var(--glow-a)/0.5)]"
                style={{
                  borderColor: 'rgb(var(--hairline) / 0.12)',
                  backgroundColor: 'rgb(var(--surface-raised) / 0.45)',
                }}
              >
                <span
                  aria-hidden
                  className="flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs transition-colors duration-500"
                  style={{ borderColor: 'rgb(var(--glow-a) / 0.4)', color: 'rgb(var(--glow-a))' }}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="display-heading mt-5 text-xl leading-snug sm:text-2xl">{cert.title}</h3>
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
