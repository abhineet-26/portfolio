import { motion } from 'framer-motion'
import { contact, meta } from '../content/site'
import { Reveal } from '../components/Reveal'
import { Icon, CONTACT_ICON } from '../components/Icon'

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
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
          <p className="eyebrow">Contact</p>
          <h2
            id="contact-heading"
            className="display-heading mt-6 text-5xl leading-[1.02] sm:text-7xl lg:text-8xl"
          >
            {contact.heading}
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{contact.body}</p>
          <a
            href={`${import.meta.env.BASE_URL}${meta.resumeUrl}`}
            download
            className="btn-primary mt-10 group"
            style={{ backgroundColor: 'rgb(var(--glow-a))', color: 'rgb(var(--ink-950, 7 8 11))' }}
          >
            Download CV
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {contact.links.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="card-hover group relative flex items-center gap-5 overflow-hidden rounded-2xl border p-6 transition-colors duration-500 hover:border-[rgb(var(--glow-a)/0.5)]"
              style={{
                borderColor: 'rgb(var(--hairline) / 0.12)',
                backgroundColor: 'rgb(var(--surface-raised) / 0.5)',
              }}
            >
              <div
                aria-hidden
                className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border transition-colors duration-500 group-hover:border-[rgb(var(--glow-a)/0.6)] group-hover:bg-[rgb(var(--glow-a)/0.1)]"
                style={{ borderColor: 'rgb(var(--hairline) / 0.16)' }}
              >
                <Icon
                  name={CONTACT_ICON[link.label] ?? 'link'}
                  className="h-6 w-6 text-muted transition-colors duration-500 group-hover:text-[rgb(var(--glow-a))]"
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{link.label}</p>
                <p className="mt-1 truncate font-display text-lg tracking-tightest sm:text-xl">{link.value}</p>
              </div>
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="ml-auto h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[rgb(var(--glow-a))]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </motion.a>
          ))}
        </div>

        <div className="flex flex-col gap-3 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} {meta.brand}</p>
          <a
            href="#top"
            className="font-mono text-xs uppercase tracking-[0.24em] text-muted transition-colors hover:text-[rgb(var(--glow-a))]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Contact
