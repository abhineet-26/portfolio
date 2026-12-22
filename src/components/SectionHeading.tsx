import { Reveal } from './Reveal'

interface SectionHeadingProps {
  title: React.ReactNode
  id?: string
}

export function SectionHeading({ title, id }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 sm:mb-20">
      <h2
        id={id}
        className="display-heading text-4xl leading-[1.05] sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
    </Reveal>
  )
}
