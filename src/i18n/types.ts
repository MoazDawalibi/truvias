export type Locale = 'ar' | 'en'

type Pair = readonly [title: string, text: string]

export interface Dictionary {
  meta: { title: string; description: string; ogLocale: string }
  nav: readonly [string, string, string, string, string]
  skip: string
  instagram: string
  menu: string
  theme: string
  langLabel: string
  langShort: string
  hero: {
    live: string
    title: string
    sub: string
    wa: string
    ig: string
    syria: string
    checks: readonly [string, string, string]
    status: string
    active: string
    cardSmall: string
    cardTitle: string
    nodes: readonly [string, string, string, string]
    steps: readonly [string, string, string, string]
    metrics: readonly (readonly [string, string])[]
    tag: string
    tagValue: string
  }
  services: { title: string; sub: string; items: readonly Pair[] }
  how: { title: string; sub: string; steps: readonly [Pair, Pair, Pair, Pair] }
  pricing: {
    title: string
    sub: string
    currency: string
    quoted: string
    note: string
    cards: readonly (readonly [category: string, amount: number | null, tag: string])[]
  }
  reviews: {
    title: string
    sub: string
    ratingLabel: string
    stats: readonly (readonly [label: string, value: number, suffix: '+' | '%'])[]
    items: readonly (readonly [quote: string, name: string, detail: string])[]
    prev: string
    next: string
  }
  contact: {
    title: string
    sub: string
    wa: string
    call: string
    phone: string
    response: string
    responseValue: string
  }
  footer: { description: string; quickLinks: string; contact: string; rights: string; credit: string }
  dock: string
  notFound: { title: string; text: string; home: string }
}
