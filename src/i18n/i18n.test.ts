import { describe, expect, it } from 'vitest'
import { ar } from './ar'
import { en } from './en'

type Shape = string | number | null | Shape[] | { [k: string]: Shape }

// Same keys, same array lengths, same value kinds: catches an AR/EN mismatch like the old site's pricing.
function shape(value: unknown): Shape {
  if (Array.isArray(value)) return value.map(shape)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]))
  }
  return value === null ? null : typeof value
}

describe('dictionaries', () => {
  it('Arabic and English have the same structure', () => {
    expect(shape(en)).toEqual(shape(ar))
  })

  it('show the same prices in both languages', () => {
    const amounts = (d: typeof ar) => d.pricing.cards.map((c) => c[1])
    expect(amounts(ar)).toEqual([50, 100, null, null])
    expect(amounts(en)).toEqual(amounts(ar))
  })

  it('carry no coming-soon items', () => {
    const text = JSON.stringify([ar, en])
    expect(text).not.toMatch(/قريباً|Coming soon/i)
  })

  it('has no English UI words in the Arabic navigation', () => {
    for (const label of ar.nav) expect(label).not.toMatch(/[A-Za-z]/)
  })
})
