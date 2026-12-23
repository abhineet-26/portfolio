import { contact, meta } from '../content/site'
import { Badge } from '../components/Badge'
import { SectionHeading } from '../components/SectionHeading'

export function Contact() {
  return (
    <footer id="contact" className="contact-section relative z-10" aria-labelledby="contact-heading">
      <div className="shell">
        <SectionHeading title={contact.heading} id="contact-heading" />
        <div className="contact-content grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-muted">{contact.body}</p>
            <a href={`${import.meta.env.BASE_URL}${meta.resumeUrl}`} download className="btn-primary mt-6">
              Download CV
            </a>
          </div>
          <ul className="contact-list">
            {contact.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <Badge label={link.label} />
                  <span className="break-all font-medium">{link.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="contact-bottom">
          <p className="text-sm text-muted">© {new Date().getFullYear()} {meta.brand}</p>
          <a href="#top" className="text-sm font-medium">Back to top</a>
        </div>
      </div>
    </footer>
  )
}

export default Contact
