import type { ReactNode } from 'react'
import layout from '../layout.module.css'

interface SectionHeadingProps {
  id: string
  title: string
  controls?: ReactNode
}

export function SectionHeading({ id, title, controls }: SectionHeadingProps) {
  return (
    <div className={layout.row}>
      <h2 id={id}>{title}</h2>
      {controls}
    </div>
  )
}
