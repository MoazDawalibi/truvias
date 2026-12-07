import type { Dictionary } from '../i18n'
import { Section } from './Section'

export function HowItWorks({ t }: { t: Dictionary['how'] }) {
  return (
    <Section id="how" title={t.title} sub={t.sub} alt>
      <ol className="tl" id="tl">
        <li className="tl-line" aria-hidden="true">
          <i />
        </li>
        {t.steps.map(([title, text], i) => (
          <li key={title} className="st rv" style={{ '--i': i } as React.CSSProperties}>
            <span className="num" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
