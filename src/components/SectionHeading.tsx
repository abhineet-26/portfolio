interface SectionHeadingProps {
  title: React.ReactNode
  id?: string
}

export function SectionHeading({ title, id }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2 id={id}>{title}</h2>
      <span aria-hidden="true" />
    </div>
  )
}
