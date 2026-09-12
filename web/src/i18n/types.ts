export type Locale = 'es' | 'en'

export const LOCALES: Locale[] = ['es', 'en']
export const DEFAULT_LOCALE: Locale = 'es'
export const LOCALE_STORAGE_KEY = 'portfolio-locale'

export function isLocale(value: string): value is Locale {
  return value === 'es' || value === 'en'
}
