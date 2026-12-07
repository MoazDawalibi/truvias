import type { Dictionary, Locale } from '../i18n'
import basmaBlack from '../assets/basma-black.png'
import basmaWhite from '../assets/basma-white.png'
import { Logo } from './Logo'
import { Socials } from './Socials'

export function Footer({ t, locale, year }: { t: Dictionary; locale: Locale; year: number }) {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-g">
          <div>
            <Logo href="#top" />
            <p>{t.footer.description}</p>
          </div>
          <Socials t={t} />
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
