import { useRef } from 'react'
import type { Dictionary, Locale } from '../i18n'
import { ChevronIcon, QuoteIcon } from './Icons'
import { Section } from './Section'

export function Reviews({ t, locale }: { t: Dictionary['reviews']; locale: Locale }) {
  const listRef = useRef<HTMLDivElement>(null)
  const rtl = locale === 'ar'

  const scroll = (dir: 1 | -1) => {
    const list = listRef.current
    const first = list?.firstElementChild as HTMLElement | null
    if (!list || !first) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollBy({ left: (rtl ? -1 : 1) * dir * (first.offsetWidth + 12), behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <Section id="reviews" title={t.title} sub={t.sub} alt>
      <div className="ov">
        <div className="rate rv">
          <b className="n" data-count="4.9" data-dec="1">
            4.9
          </b>
          <div>
            <span>{t.ratingLabel}</span>
            <span className="stars" role="img" aria-label="4.9 / 5">
              <i className="bgst" />
              <i className="fg" />
            </span>
          </div>
        </div>
        <div className="stats">
          {t.stats.map(([label, value, suffix], i) => (
            <div key={label} className="stat rv" style={{ '--i': i + 1 } as React.CSSProperties}>
              <b className="n">
                {suffix === '+' && '+'}
                <span data-count={value}>{value}</span>
                {suffix === '%' && '%'}
              </b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="qs" ref={listRef}>
        {t.items.map(([quote, name, detail], i) => (
          <figure key={name} className="q rv" style={{ '--i': i } as React.CSSProperties}>
            <QuoteIcon className="qm" />
            <blockquote>{quote}</blockquote>
            <figcaption className="who">
              <span className="av" aria-hidden="true">
                {name[0]}
              </span>
              <span>
                <b>{name}</b>
                <span>{detail}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="qnav">
        <button className="ib" type="button" aria-label={t.prev} onClick={() => scroll(-1)}>
          <ChevronIcon flip={rtl} />
        </button>
        <button className="ib" type="button" aria-label={t.next} onClick={() => scroll(1)}>
          <ChevronIcon flip={!rtl} />
        </button>
      </div>
    </Section>
  )
}
