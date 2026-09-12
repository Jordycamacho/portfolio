import { Link } from 'react-router-dom'

import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n/I18nProvider'

export function NotFoundPage() {
  const { t } = useI18n()

  return (
    <>
      <Seo title={t.notFound.seoTitle} description="404" path="/404" />
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-5 py-32 text-center">
        <p className="font-display text-7xl font-extrabold text-gradient">404</p>
        <h1 className="mt-4 text-2xl font-bold">{t.notFound.title}</h1>
        <p className="mt-2 text-[var(--color-muted-foreground)]">{t.notFound.description}</p>
        <Link to="/" className="mt-8">
          <Button>{t.notFound.backHome}</Button>
        </Link>
      </div>
    </>
  )
}
