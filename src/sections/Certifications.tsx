import { certifications } from '../content/site'
import { SectionHeading } from '../components/SectionHeading'

export function Certifications() {
  return (
    <section id="certifications" className="section-shell" aria-labelledby="certifications-heading">
      <div className="shell">
        <SectionHeading title={certifications.heading} id="certifications-heading" />
        <ul className="editorial-grid">
          {certifications.items.map((cert) => (
            <li key={cert.title} className="editorial-cell">
              <h3 className="text-xl font-bold leading-snug tracking-tight">{cert.title}</h3>
              <p className="mt-2 text-sm text-muted">{cert.issuer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Certifications
