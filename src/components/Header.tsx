import type { Dictionary, Locale } from '../i18n'
import { otherLocale, pathOf } from '../i18n'
import { INSTAGRAM_URL, SECTION_IDS, whatsappUrl } from '../lib/links'
import { ChevronIcon, InstagramIcon, MoonIcon, SunIcon, WhatsAppIcon } from './Icons'
import { Logo } from './Logo'
import { Socials } from './Socials'

interface Props {
  t: Dictionary
  locale: Locale
  menuOpen: boolean
  onMenu: (open: boolean) => void
  onTheme: () => void
}

export function Header({ t, locale, menuOpen, onMenu, onTheme }: Props) {
  const other = otherLocale(locale)
  return (
    <>
      <header className="hdr" id="hdr">
        <div className="wrap in">
          <Logo href="#top" />
          <nav className="nav" aria-label={t.menu}>
            {t.nav.map((label, i) => (
              <a key={SECTION_IDS[i]} href={`#${SECTION_IDS[i]}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="acts">
            <button className="ib theme-btn" type="button" aria-label={t.theme} onClick={onTheme}>
              <SunIcon className="i-sun" />
              <MoonIcon className="i-moon" />
            </button>
            <a className="ib lang" href={pathOf(other)} hrefLang={other} lang={other} aria-label={t.langLabel}>
              {t.langShort}
            </a>
            <a className="btn btn-ghost ig-top" href={INSTAGRAM_URL} target="_blank" rel="noopener">
              <InstagramIcon />
              <span>{t.instagram}</span>
            </a>
            <button
              className="ib burger"
              type="button"
              aria-label={t.menu}
              aria-expanded={menuOpen}
              aria-controls="sheet"
              onClick={() => onMenu(!menuOpen)}
            >
              <span className="bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>
      <div className="sheet" id="sheet" inert={!menuOpen}>
        {t.nav.map((label, i) => (
          <a
            key={SECTION_IDS[i]}
            className="l"
            style={{ '--i': i } as React.CSSProperties}
            href={`#${SECTION_IDS[i]}`}
            onClick={() => onMenu(false)}
          >
            <span>{label}</span>
            <ChevronIcon flip={locale === 'en'} />
          </a>
        ))}
        <a className="btn btn-wa" href={whatsappUrl} target="_blank" rel="noopener">
          <WhatsAppIcon />
          <span>{t.dock}</span>
        </a>
        <Socials t={t} className="sheet-socials" />
      </div>
    </>
  )
}
