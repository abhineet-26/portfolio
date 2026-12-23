import { about } from '../content/site'
import { SectionHeading } from '../components/SectionHeading'

export function About() {
  return (
    <section id="about" className="section-shell" aria-labelledby="about-heading">
      <div className="shell">
        <SectionHeading title="I am Abhineet." id="about-heading" />
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 lg:col-span-7">
            {about.paragraphs.map((paragraph, index) => (
              <p key={paragraph} className={`leading-relaxed ${index === 0 ? 'text-xl sm:text-2xl' : 'text-base text-muted sm:text-lg'}`}>
                {paragraph}
              </p>
            ))}
            <dl className="editorial-grid mt-8">
              {about.highlights.map((highlight) => (
                <div key={highlight.label} className="editorial-cell">
                  <dt className="text-sm text-muted">{highlight.label}</dt>
                  <dd className="mt-1 text-2xl font-bold">{highlight.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            src={`${import.meta.env.BASE_URL}avatar.png`}
            alt={about.avatarAlt}
            className="aspect-[4/5] w-full object-cover lg:col-span-5"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

export default About
