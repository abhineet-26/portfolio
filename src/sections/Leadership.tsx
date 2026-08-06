import { leadership } from '../content/site'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Leadership() {
  return (
    <section id="leadership" className="section-shell" aria-labelledby="leadership-heading">
      <div className="shell">
        <SectionHeading
          index="06"
          eyebrow="Beyond the code"
          title={leadership.heading}
          id="leadership-heading"
        />

        <ul className="grid gap-5 sm:grid-cols-2">
          {leadership.entries.map((entry, index) => (
            <Reveal as="li" key={entry.role} delay={index * 0.08}>
              <div
                className="card-hover h-full rounded-2xl border p-8 transition-colors duration-500 hover:border-[rgb(var(--glow-a)/0.4)]"
                style={{
                  borderColor: 'rgb(var(--hairline) / 0.12)',
                  backgroundColor: 'rgb(var(--surface-raised) / 0.45)',
                }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  {entry.period}
                </p>
                <h3 className="display-heading mt-5 text-2xl sm:text-3xl">{entry.role}</h3>
                {entry.organization ? (
                  <p className="mt-2 text-base text-muted">{entry.organization}</p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
