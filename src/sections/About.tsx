import { about } from '../content/site'
import { SectionHeading } from '../components/SectionHeading'

export function About() {
  return (
    <section id="about" className="section-shell" aria-labelledby="about-heading">
      <div className="shell">
        <SectionHeading title={about.heading} id="about-heading" />
        <div className="about-layout grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="about-copy space-y-5 lg:col-span-7">
            <h3>{about.subtitle}</h3>
            <p className="about-intro leading-relaxed">{about.summary}</p>
            <dl className="about-stat">
              <div>
                <dt>{about.academicStat.label}</dt>
                <dd>{about.academicStat.value}</dd>
              </div>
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
