import { useEffect, useState } from 'react'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Pricing } from './components/Pricing'
import { Reviews } from './components/Reviews'
import { Services } from './components/Services'
import { WhatsAppDock } from './components/WhatsAppDock'
import { useSiteEffects } from './hooks/useSiteEffects'
import { dictionaries, type Locale } from './i18n'
import { toggleTheme } from './lib/theme'

export function App({ locale, year }: { locale: Locale; year: number }) {
  const t = dictionaries[locale]
  const [menuOpen, setMenuOpen] = useState(false)
  useSiteEffects()

  useEffect(() => {
    document.body.classList.toggle('open', menuOpen)
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (menuOpen) document.getElementById('dock')?.classList.remove('show')
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header t={t} locale={locale} menuOpen={menuOpen} onMenu={setMenuOpen} onTheme={toggleTheme} />
      <main id="main">
        <Hero t={t.hero} />
        <Services t={t.services} />
        <HowItWorks t={t.how} />
        <Pricing t={t.pricing} />
        <Reviews t={t.reviews} locale={locale} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t} locale={locale} year={year} />
      <WhatsAppDock label={t.dock} />
    </>
  )
}
