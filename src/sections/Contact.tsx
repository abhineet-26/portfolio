import { motion } from 'framer-motion'
import { contact, meta } from '../content/site'
import { Reveal } from '../components/Reveal'
import { Icon, CONTACT_ICON } from '../components/Icon'

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

export function Contact() {
  return (
    <footer
      id="contact"
      className="grain relative z-10 scroll-mt-24 overflow-hidden pt-24 sm:pt-32"
      aria-labelledby="contact-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[26rem]"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 100%, rgb(var(--glow-a) / 0.13), transparent 70%)',
        }}
      />

      <div className="shell relative">
        <Reveal>
          <h2
            id="contact-heading"
            className="display-heading text-5xl leading-[1.02] sm:text-7xl lg:text-8xl"
          >
            {contact.heading}
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{contact.body}</p>
          <a
            href={`${import.meta.env.BASE_URL}${meta.resumeUrl}`}
            download
            className="btn-primary mt-10"
            style={{ backgroundColor: 'rgb(var(--glow-a))', color: 'rgb(var(--ink-950, 7 8 11))' }}
          >
            Download CV
          </a>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {contact.links.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              custom={index}
              transition={{ staggerChildren: 0.08 }}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="card group flex items-center gap-5 rounded-xl border p-6 transition-all duration-300"
              style={{
                borderColor: 'rgb(var(--hairline) / 0.12)',
                backgroundColor: 'rgb(var(--surface-raised) / 0.5)',
              }}
            >
              <div
                aria-hidden
                className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border"
                style={{
                  borderColor: 'rgb(var(--hairline) / 0.16)',
                  backgroundColor: 'rgb(var(--surface-raised) / 0.8)',
                }}
              >
                <Icon
                  name={CONTACT_ICON[link.label] ?? 'link'}
                  className="h-6 w-6 text-muted"
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{link.label}</p>
                <p className="mt-1 truncate font-display text-lg tracking-tightest">{link.value}</p>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-10 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} {meta.brand}</p>
          <a
            href="#top"
            className="font-mono text-xs uppercase tracking-[0.24em] text-muted transition-colors hover:text-[rgb(var(--glow-a))]"
          >
            Top
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Contact