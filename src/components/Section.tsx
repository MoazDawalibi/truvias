import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  sub: string
  alt?: boolean
  children: ReactNode
}

export function Section({ id, title, sub, alt, children }: Props) {
  return (
    <section className={alt ? 'sec alt' : 'sec'} id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sh rv">
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{sub}</p>
        </div>
        {children}
      </div>
    </section>
  )
}
