import { Fragment } from 'react'
import type { Dictionary } from '../i18n'
import { AMAZON_URL, INSTAGRAM_URL, SHEIN_URL, whatsappUrl } from '../lib/links'
import { CheckIcon, ExternalIcon, InstagramIcon, PinIcon, WhatsAppIcon } from './Icons'
import { OrderJourney } from './OrderJourney'

const delay = (d: string) => ({ '--d': d }) as React.CSSProperties

export function Hero({ t }: { t: Dictionary['hero'] }) {
  return (
    <section className="hero" id="top">
      <div className="aur a1" />
      <div className="aur a2" />
      <div className="gridbg" />
      <div className="wrap hero-g">
        <div>
          <span className="live fade">
            <i className="dot" />
            {t.live}
          </span>
          <h1 className="h1">
            {t.title.split(' ').map((word, i) => (
              <Fragment key={i}>
                {i > 0 && ' '}
                <span className="w">
                  <span style={{ '--i': i } as React.CSSProperties}>{word}</span>
                </span>
              </Fragment>
            ))}
          </h1>
          <p className="sub fade" style={delay('.45s')}>
            {t.sub}
          </p>
          <div className="ctas fade" style={delay('.58s')}>
            <a className="btn btn-wa" href={whatsappUrl} target="_blank" rel="noopener">
              <WhatsAppIcon />
              <span>{t.wa}</span>
            </a>
            <a className="btn btn-ghost" href={INSTAGRAM_URL} target="_blank" rel="noopener">
              <InstagramIcon />
              <span>{t.ig}</span>
            </a>
          </div>
          <div className="pills fade" style={delay('.7s')}>
            <a className="pill" href={AMAZON_URL} target="_blank" rel="noopener">
              Amazon <ExternalIcon />
            </a>
            <a className="pill" href={SHEIN_URL} target="_blank" rel="noopener">
              SHEIN <ExternalIcon />
            </a>
            <span className="pill">
              <PinIcon />
              {t.syria}
            </span>
          </div>
          <div className="checks fade" style={delay('.8s')}>
            {t.checks.map((c) => (
              <span key={c}>
                <CheckIcon />
                {c}
              </span>
            ))}
          </div>
        </div>
        <OrderJourney t={t} />
      </div>
    </section>
  )
}
