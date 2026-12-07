import type { Dictionary } from '../i18n'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE, PHONE_DISPLAY, SECTION_IDS, whatsappUrl } from '../lib/links'
import basmaBlack from '../assets/basma-black.png'
import basmaWhite from '../assets/basma-white.png'
import type { Locale } from '../i18n'
import { Logo } from './Logo'

export function Footer({ t, locale, year }: { t: Dictionary; locale: Locale; year: number }) {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-g">
          <div>
            <Logo href="#top" />
            <p>{t.footer.description}</p>
          </div>
          <div>
            <h2>{t.footer.quickLinks}</h2>
            <ul>
              {t.nav.map((label, i) =>
                SECTION_IDS[i] === 'reviews' ? null : (
                  <li key={SECTION_IDS[i]}>
                    <a href={`#${SECTION_IDS[i]}`}>{label}</a>
                  </li>
                ),
              )}
            </ul>
          </div>
          <div>
            <h2>{t.footer.contact}</h2>
            <ul>
              <li>
                <a href={`tel:${PHONE}`}>
                  <span className="n">{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
                  <span className="n">{INSTAGRAM_HANDLE}</span>
                </a>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="copy">
          <p>
            © <span className="n">{year}</span> {t.footer.rights}
          </p>
          <a
            className="basma-signature"
            href="https://basmacompany.tech/"
            target="_blank"
            rel="noopener"
            aria-label={locale === 'ar' ? 'صُمم وطُوّر بواسطة شركة بصمة' : 'Designed and developed by Basma Company'}
          >
            <span>{t.footer.credit}</span>
            <img className="bb" src={basmaBlack} alt="" width={18} height={18} />
            <img className="bw" src={basmaWhite} alt="" width={18} height={18} />
            <strong>BASMA</strong>
          </a>
        </div>
      </div>
    </footer>
  )
}
