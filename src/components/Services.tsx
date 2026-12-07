import type { PointerEvent } from 'react'
import type { Dictionary } from '../i18n'
import { BoxIcon, PinIcon } from './Icons'
import { Section } from './Section'

const ICONS = [BoxIcon, PinIcon]

function followPointer(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function Services({ t }: { t: Dictionary['services'] }) {
  return (
    <Section id="services" title={t.title} sub={t.sub}>
      <div className="svc">
        {t.items.map(([title, text], i) => {
          const Icon = ICONS[i] ?? BoxIcon
          return (
            <article key={title} className="sv rv" style={{ '--i': i } as React.CSSProperties} onPointerMove={followPointer}>
              <div className="ic">
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
