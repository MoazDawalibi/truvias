// Checks the built site: prerendered content per locale and gzip size budgets.
import { readdir, readFile, stat } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'dist')
const errors = []
const check = (ok, msg) => ok || errors.push(msg)

const pages = {
  ar: { dir: 'rtl', h1: 'اطلب من أي موقع عالمي', currency: 'ل.س' },
  en: { dir: 'ltr', h1: 'Order from any global store', currency: 'SYP' },
}

for (const [locale, want] of Object.entries(pages)) {
  const html = await readFile(path.join(dist, locale, 'index.html'), 'utf8')
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
  check(html.includes(`<html lang="${locale}" dir="${want.dir}"`), `/${locale}/: wrong lang/dir`)
  check(text.includes(want.h1), `/${locale}/: H1 missing from prerendered HTML`)
  check(/<h1[\s>]/.test(html), `/${locale}/: no <h1>`)
  check(html.includes('property="og:image"'), `/${locale}/: no Open Graph image`)
  check(html.includes('name="description"'), `/${locale}/: no meta description`)
  check(html.includes('https://wa.me/963939511908'), `/${locale}/: WhatsApp link missing`)
  check(/>50</.test(html) && />100</.test(html) && html.includes(want.currency), `/${locale}/: prices 50 / 100 missing`)
  check(!/قريباً|Coming soon/i.test(text), `/${locale}/: coming-soon text present`)
  const gz = gzipSync(html).length
  check(gz <= 20 * 1024, `/${locale}/: HTML ${gz} B gz > 20 KB`)
}

const assets = await readdir(path.join(dist, 'assets'))
let js = 0
let css = 0
let fonts = 0
for (const f of assets) {
  const file = path.join(dist, 'assets', f)
  if (f.endsWith('.js')) js += gzipSync(await readFile(file)).length
  else if (f.endsWith('.css')) css += gzipSync(await readFile(file)).length
  else if (f.endsWith('.woff2')) fonts += (await stat(file)).size
}
check(js <= 80 * 1024, `JS ${js} B gz > 80 KB`)
check(css <= 15 * 1024, `CSS ${css} B gz > 15 KB`)

console.log(`JS ${(js / 1024).toFixed(1)} KB gz, CSS ${(css / 1024).toFixed(1)} KB gz, fonts on disk ${(fonts / 1024).toFixed(0)} KB (all subsets)`)
if (errors.length) {
  console.error(errors.map((e) => `- ${e}`).join('\n'))
  process.exit(1)
}
console.log('dist checks passed')
