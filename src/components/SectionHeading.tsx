import { Reveal } from './Reveal'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: React.ReactNode
  id?: string
}

export function SectionHeading({ index, eyebrow, title, id }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 sm:mb-20">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-muted">{index}</span>
        <span className="eyebrow">{eyebrow}</span>
        <span aria-hidden className="hairline h-px flex-1" />
      </div>
      <h2
        id={id}
        className="display-heading mt-6 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
    </Reveal>
  )
}
