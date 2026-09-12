import { useI18n } from '@/i18n/I18nProvider'
import type { Locale } from '@/i18n/types'

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { locale, setLocale } = useI18n()

  function toggle() {
    const next: Locale = locale === 'es' ? 'en' : 'es'
    setLocale(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`rounded-lg border border-[var(--color-border-solid)] px-2.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--color-muted-foreground)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-foreground)] ${className}`}
      aria-label={locale === 'es' ? 'Switch to English' : 'Cambiar a español'}
      title={locale === 'es' ? 'English' : 'Español'}
    >
      {locale === 'es' ? 'EN' : 'ES'}
    </button>
  )
}
