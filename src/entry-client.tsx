import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './fonts'
import { localeFromPath } from './i18n'
import './styles.css'

const container = document.getElementById('root')!
const locale = localeFromPath(location.pathname)
const year = Number(container.dataset.year) || new Date().getFullYear()
const app = (
  <StrictMode>
    <App locale={locale} year={year} />
  </StrictMode>
)

if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
