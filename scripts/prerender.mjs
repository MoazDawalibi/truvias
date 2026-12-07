// Renders /ar/, /en/ and the 404 page to static HTML after `vite build` (client) and
// `vite build --ssr` (server bundle). Each page gets its own lang/dir, title, description,
// canonical, hreflang and Open Graph tags, so links preview correctly on WhatsApp.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
const SITE_URL = (process.env.SITE_URL || 'https://truvias.vercel.app').replace(/\/$/, '')

const { renderPage, renderNotFound, dictionaries, dirOf, locales } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const year = new Date().getFullYear()

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head(locale) {
  const t = dictionaries[locale]
  const url = `${SITE_URL}/${locale}/`
  const alternates = locales
    .map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_URL}/${l}/" />`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${SITE_URL}/ar/" />`)
  return [
    `<meta name="description" content="${esc(t.meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Truvias" />`,
    `<meta property="og:title" content="${esc(t.meta.title)}" />`,
    `<meta property="og:description" content="${esc(t.meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${t.meta.ogLocale}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ')
}

function page({ lang, dir, title, headTags, body, hydrate = true, year: y }) {
  let html = template
    .replace('<html lang="ar" dir="rtl"', `<html lang="${lang}" dir="${dir}"`)
    .replace('<title>Truvias</title>', `<title>${esc(title)}</title>`)
    .replace('<!--head-->', headTags)
    .replace('<div id="root"><!--app--></div>', `<div id="root" data-year="${y ?? year}">${body}</div>`)
  if (!hydrate) html = html.replace(/<script type="module"[^>]*><\/script>\s*/g, '')
  if (!html.includes(body)) throw new Error(`Template placeholders not found for ${lang}`)
  return html
}

for (const locale of locales) {
  const t = dictionaries[locale]
  const html = page({ lang: locale, dir: dirOf(locale), title: t.meta.title, headTags: head(locale), body: renderPage(locale, year) })
  await mkdir(path.join(dist, locale), { recursive: true })
  await writeFile(path.join(dist, locale, 'index.html'), html)
}

await writeFile(
  path.join(dist, '404.html'),
  page({
    lang: 'ar',
    dir: 'rtl',
    title: 'Truvias | 404',
    headTags: '<meta name="robots" content="noindex" />',
    body: renderNotFound(),
    hydrate: false,
  }),
)

// `/` is redirected to /ar/ by vercel.json; keep a copy of the Arabic page as a fallback for other hosts.
await writeFile(path.join(dist, 'index.html'), await readFile(path.join(dist, 'ar', 'index.html'), 'utf8'))
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locales
    .map((l) => `  <url><loc>${SITE_URL}/${l}/</loc></url>`)
    .join('\n')}\n</urlset>\n`,
)
await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${locales.map((l) => `/${l}/`).join(', ')} and 404.html`)
