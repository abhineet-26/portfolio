import { motion } from 'framer-motion'
import { skills } from '../content/site'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Icon, iconForSkill } from '../components/Icon'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
}

export function Skills() {
  return (
    <section id="skills" className="section-shell" aria-labelledby="skills-heading">
      <div className="shell">
        <SectionHeading index="02" eyebrow="Capabilities" title={skills.heading} id="skills-heading" />

        <ul
          className="grid gap-px overflow-hidden rounded-3xl border sm:grid-cols-2"
          style={{
            borderColor: 'rgb(var(--hairline) / 0.12)',
            backgroundColor: 'rgb(var(--hairline) / 0.08)',
          }}
        >
          {skills.groups.map((group, index) => (
            <Reveal
              as="li"
              key={group.category}
              delay={index * 0.08}
              className={`card-hover relative isolate p-7 sm:p-9 ${index === skills.groups.length - 1 ? 'sm:col-span-2' : ''}`}
            >
              <div className="absolute inset-0 -z-10" style={{ backgroundColor: 'rgb(var(--surface-raised) / 0.6)' }} />
              <h3 className="font-display text-xl tracking-tight sm:text-2xl">{group.category}</h3>

              <motion.ul
                className="mt-6 flex flex-wrap gap-2.5"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-80px' }}
              >
                {group.items.map((itemLabel) => (
                  <motion.li
                    key={itemLabel}
                    variants={item}
                    className="group inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[0.95rem] transition-colors duration-300 hover:border-[rgb(var(--glow-a)/0.5)]"
                    style={{ borderColor: 'rgb(var(--hairline) / 0.16)' }}
                  >
                    <Icon
                      name={iconForSkill(itemLabel)}
                      className="h-[1.35rem] w-[1.35rem] shrink-0 text-[rgb(var(--glow-a))] transition-transform duration-300 group-hover:scale-110"
                    />
                    <span>{itemLabel}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Skills
