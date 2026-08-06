import { about, meta } from '../content/site'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function About() {
  return (
    <section id="about" className="section-shell" aria-labelledby="about-heading">
      <div className="shell">
        <SectionHeading index="01" eyebrow="Profile" title={about.heading} id="about-heading" />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Text + cards (left, wider) */}
          <div className="lg:col-span-7">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.1}>
                <p
                  className={`text-xl leading-relaxed sm:text-2xl ${index > 0 ? 'mt-7' : ''}`}
                  style={{
                    color: index === 0 ? 'rgb(var(--text-primary))' : 'rgb(var(--text-muted))',
                  }}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}

            {/* Highlight cards moved BELOW the text (per request). */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {about.highlights.map((highlight, index) => (
                <Reveal key={highlight.value} delay={0.15 + index * 0.1}>
                  <div
                    className="card-hover h-full rounded-2xl border p-7"
                    style={{
                      borderColor: 'rgb(var(--hairline) / 0.12)',
                      backgroundColor: 'rgb(var(--surface-raised) / 0.5)',
                    }}
                  >
                    <dt className="font-display text-4xl leading-none text-gradient sm:text-5xl">
                      {highlight.value}
                    </dt>
                    <dd className="mt-3 text-base leading-relaxed text-muted">{highlight.label}</dd>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Portrait (right) */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div
                className="relative overflow-hidden rounded-3xl border"
                style={{ borderColor: 'rgb(var(--hairline) / 0.14)' }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}${meta.avatar}`}
                  alt={about.avatarAlt}
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgb(var(--surface) / 0.45), transparent 55%)' }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
