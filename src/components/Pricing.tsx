import type { Dictionary } from '../i18n'
import { formatNumber } from '../lib/format'
import { InfoIcon } from './Icons'
import { Section } from './Section'

export function Pricing({ t }: { t: Dictionary['pricing'] }) {
  return (
    <Section id="pricing" title={t.title} sub={t.sub}>
      <div className="prices">
        {t.cards.map(([category, amount, tag], i) => (
          <article key={category} className={i === 1 ? 'pc rv hl' : 'pc rv'} style={{ '--i': i } as React.CSSProperties}>
            <span className="tag">{tag}</span>
            <h3 className="cat">{category}</h3>
            {amount === null ? (
              <div className="amt q">
                <b>{t.quoted}</b>
              </div>
            ) : (
              <div className="amt">
                <b className="n" data-count={amount}>
                  {formatNumber(amount)}
                </b>
                <small>{t.currency}</small>
              </div>
            )}
          </article>
        ))}
      </div>
      <p className="note rv">
        <InfoIcon />
        <span>{t.note}</span>
      </p>
    </Section>
  )
}
