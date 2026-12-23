import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'section' | 'article' | 'span'
  y?: number
}

/** Keep section content visible throughout scrolling. */
export function Reveal({ children, className, as: Element = 'div' }: RevealProps) {
  return <Element className={className}>{children}</Element>
}
