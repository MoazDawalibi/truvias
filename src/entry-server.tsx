import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { dictionaries, dirOf, locales, type Locale } from './i18n'
import { NotFound } from './NotFound'

export { dictionaries, dirOf, locales }

export function renderPage(locale: Locale, year: number): string {
  return renderToString(
    <StrictMode>
      <App locale={locale} year={year} />
    </StrictMode>,
  )
}

export function renderNotFound(): string {
  return renderToString(<NotFound />)
}
