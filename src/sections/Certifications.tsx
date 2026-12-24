import { certifications } from '../content/site'
import { SectionHeading } from '../components/SectionHeading'
import { Badge } from '../components/Badge'

export function Certifications() {
  return (
    <section id="certifications" className="section-shell" aria-labelledby="certifications-heading">
      <div className="shell">
        <SectionHeading title={certifications.heading} id="certifications-heading" />
        <ul className="certificate-grid">
          {certifications.items.map((cert) => (
            <li key={cert.title} className="certificate-item">
              <div className="certificate-image">
                <img
                  src={`${import.meta.env.BASE_URL}${cert.image ?? 'certificate-placeholder.svg'}`}
                  alt={cert.image ? `${cert.title} certificate` : ''}
                  loading="lazy"
                />
                {!cert.image && <span>Preview coming soon</span>}
              </div>
              <div className="certificate-details">
                <h3 className="font-bold leading-snug tracking-tight">{cert.title}</h3>
                <p className="mt-2 text-muted">{cert.issuer}</p>
                <div className="mt-4">
                  {cert.verificationUrl ? (
                    <a className="project-badge-link" href={cert.verificationUrl} target="_blank" rel="noopener noreferrer">
                      <Badge label="Verify certificate" />
                    </a>
                  ) : cert.image ? (
                    <a className="project-badge-link" href={`${import.meta.env.BASE_URL}${cert.image}`} target="_blank" rel="noopener noreferrer">
                      <Badge label="View certificate" />
                    </a>
                  ) : (
                    <span className="certificate-pending" aria-disabled="true" title="Verification link coming soon">
                      <Badge label="Verify certificate" soon />
                    </span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Certifications
