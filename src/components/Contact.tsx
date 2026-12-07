import type { Dictionary } from '../i18n'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE, PHONE_DISPLAY, whatsappUrl } from '../lib/links'
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from './Icons'

export function Contact({ t }: { t: Dictionary['contact'] }) {
  return (
    <section className="sec contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="cta rv">
          <h2 id="contact-title">{t.title}</h2>
          <p>{t.sub}</p>
          <div className="ctas">
            <a className="btn btn-wa" href={whatsappUrl} target="_blank" rel="noopener">
              <WhatsAppIcon />
              <span>{t.wa}</span>
            </a>
            <a className="btn btn-ghost" href={INSTAGRAM_URL} target="_blank" rel="noopener">
              <InstagramIcon />
              <span>Instagram</span>
            </a>
            <a className="btn btn-ghost" href={`tel:${PHONE}`}>
              <PhoneIcon />
              <span>{t.call}</span>
            </a>
          </div>
          <div className="cinfo">
            <a className="ci" href={whatsappUrl} target="_blank" rel="noopener">
              <span>{t.phone}</span>
              <b className="n">{PHONE_DISPLAY}</b>
            </a>
            <a className="ci" href={INSTAGRAM_URL} target="_blank" rel="noopener">
              <span>Instagram</span>
              <b className="n">{INSTAGRAM_HANDLE}</b>
            </a>
            <div className="ci">
              <span>{t.response}</span>
              <b>{t.responseValue}</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
