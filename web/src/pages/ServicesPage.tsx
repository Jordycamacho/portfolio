import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Seo } from '@/components/Seo'
import { Section } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { serviceIcons } from '@/data/profile'
import { useI18n } from '@/i18n/I18nProvider'

export function ServicesPage() {
  const { t } = useI18n()

  return (
    <>
      <Seo title={t.services.seoTitle} description={t.services.seoDescription} path="/servicios" />

      <Section
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        description={t.services.description}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.servicesList.map((service) => {
            const Icon = serviceIcons[service.key] ?? serviceIcons.apis
            return (
              <Card key={service.key} className="p-6">
                <Icon className="h-8 w-8 text-[var(--color-primary)]" />
                <h3 className="mt-4 text-xl font-semibold">{service.title}</h3>
                <p className="mt-2 text-[var(--color-muted-foreground)]">{service.description}</p>
              </Card>
            )
          })}
        </div>
      </Section>

      <Section
        eyebrow={t.services.processEyebrow}
        title={t.services.processTitle}
        className="pt-0"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step) => (
            <Card key={step.n} className="p-6">
              <span className="font-display text-3xl font-bold text-gradient">{step.n}</span>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-muted-foreground)]">{step.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <Card className="p-10 text-center sm:p-14">
          <h2 className="text-3xl font-bold">{t.services.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-[var(--color-muted-foreground)]">
            {t.services.ctaDescription}
          </p>
          <Link to="/contacto" className="mt-8 inline-block">
            <Button size="lg">
              {t.services.ctaButton} <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </Card>
      </Section>
    </>
  )
}
