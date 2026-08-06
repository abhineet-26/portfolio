import { experience } from '../content/site'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="section-shell" aria-labelledby="experience-heading">
      <div className="shell">
        <SectionHeading
          index="03"
          eyebrow="Timeline"
          title={experience.heading}
          id="experience-heading"
        />

        <ol className="relative">
          <span
            aria-hidden
            className="absolute left-[5px] top-2 hidden h-[calc(100%-1rem)] w-px sm:block"
            style={{ backgroundColor: 'rgb(var(--hairline) / 0.14)' }}
          />
          {experience.entries.map((entry, index) => (
            <Reveal as="li" key={entry.role} delay={index * 0.08} className="relative sm:pl-12">
              <span
                aria-hidden
                className="absolute left-0 top-2 hidden h-[11px] w-[11px] rounded-full border sm:block"
                style={{
                  borderColor: 'rgb(var(--glow-a) / 0.7)',
                  backgroundColor: 'rgb(var(--surface))',
                  boxShadow: '0 0 0 4px rgb(var(--glow-a) / 0.1)',
                }}
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="display-heading text-2xl sm:text-3xl">
                  {entry.role}
                  <span className="text-muted"> — {entry.organization}</span>
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  {entry.period}
                </p>
              </div>
              <ul className="mt-5 space-y-3">
                {entry.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-lg leading-relaxed text-muted">
                    <span aria-hidden className="mt-[0.7rem] h-px w-4 shrink-0 hairline" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
