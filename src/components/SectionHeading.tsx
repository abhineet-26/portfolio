import { HeadingParticles } from './HeadingParticles'

interface SectionHeadingProps {
  title: React.ReactNode
  id?: string
}

export function SectionHeading({ title, id }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2 id={id}>
        <span className="heading-text">{title}</span>
        <HeadingParticles />
      </h2>
      <span aria-hidden="true" />
    </div>
  )
}
