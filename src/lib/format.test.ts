import { describe, expect, it } from 'vitest'
import { formatNumber } from './format'

describe('formatNumber', () => {
  it('uses Western digits and thousands separators', () => {
    expect(formatNumber(50)).toBe('50')
    expect(formatNumber(12500)).toBe('12,500')
  })

  it('rounds integers and keeps fixed decimals when asked', () => {
    expect(formatNumber(99.6)).toBe('100')
    expect(formatNumber(4.9, 1)).toBe('4.9')
    expect(formatNumber(0, 1)).toBe('0.0')
  })
})
