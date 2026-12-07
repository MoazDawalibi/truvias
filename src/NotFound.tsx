import { dictionaries, pathOf, type Locale } from './i18n'
import { Logo } from './components/Logo'

export function NotFound() {
  const locales: Locale[] = ['ar', 'en']
  return (
    <main className="nf">
      <Logo href="/ar/" />
      {locales.map((l) => (
        <section key={l} lang={l} dir={l === 'ar' ? 'rtl' : 'ltr'}>
          <h1>{dictionaries[l].notFound.title}</h1>
          <p>{dictionaries[l].notFound.text}</p>
          <a className="btn btn-wa" href={pathOf(l)}>
            {dictionaries[l].notFound.home}
          </a>
        </section>
      ))}
    </main>
  )
}
