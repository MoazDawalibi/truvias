# Truvias

Landing page for Truvias: ordering from Amazon and SHEIN with delivery to Syria.
Arabic (default, RTL) and English, light and dark themes.

Live: https://truvias.vercel.app

## Stack

- Vite + React + TypeScript
- `/ar/` and `/en/` are prerendered to static HTML at build time, then hydrated in the browser
- Self-hosted fonts (IBM Plex Sans Arabic, Alexandria, Inter)
- Deployed on Vercel from `main`

## Develop

```bash
npm install
npm run dev        # http://localhost:5173/ar/
```

## Build and check

```bash
npm run build      # type-check, client build, server build, prerender into dist/
npm run check      # prerendered content and size budgets
npm test           # unit tests
npm run lint
npm run preview    # serve dist/ locally
```

## Where things live

| Path | What |
|---|---|
| `src/i18n/ar.ts`, `src/i18n/en.ts` | All page copy, one typed dictionary per language |
| `src/lib/links.ts` | WhatsApp, Instagram, phone and store links |
| `src/components/` | Page sections |
| `src/styles.css` | Design tokens and styles |
| `scripts/prerender.mjs` | Writes `dist/ar/`, `dist/en/`, `404.html` and `sitemap.xml` |
| `vercel.json` | `/` → `/ar/` redirect, cache and security headers |
