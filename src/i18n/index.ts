import { ar } from './ar'
import { en } from './en'
import type { Dictionary, Locale } from './types'

export type { Dictionary, Locale }

export const locales: readonly Locale[] = ['ar', 'en']
export const dictionaries: Record<Locale, Dictionary> = { ar, en }

export const dirOf = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr')
export const pathOf = (locale: Locale) => `/${locale}/`
export const otherLocale = (locale: Locale): Locale => (locale === 'ar' ? 'en' : 'ar')

export function localeFromPath(pathname: string): Locale {
  return pathname.startsWith('/en') ? 'en' : 'ar'
}
