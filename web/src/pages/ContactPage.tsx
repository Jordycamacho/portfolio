import { type FormEvent, useState } from 'react'
import { CheckCircle2, Loader2, Mail, Phone } from 'lucide-react'

import { getApiErrorMessage } from '@/api/client'
import { useContact } from '@/api/contact'
import { Seo } from '@/components/Seo'
import { Section } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { profileIdentity } from '@/data/profile'
import { useI18n } from '@/i18n/I18nProvider'

export function ContactPage() {
  const { t } = useI18n()
  const contact = useContact()
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const form = e.currentTarget
    const data = new FormData(form)

    contact.mutate(
      {
        name: String(data.get('name') ?? ''),
        email: String(data.get('email') ?? ''),
        company: String(data.get('company') ?? '') || undefined,
        message: String(data.get('message') ?? ''),
        website: String(data.get('website') ?? ''),
      },
      {
        onSuccess: () => form.reset(),
        onError: (err) => setError(getApiErrorMessage(err, t.contact.errorFallback)),
      },
    )
  }

  return (
    <>
      <Seo title={t.contact.seoTitle} description={t.contact.seoDescription} path="/contacto" />

      <Section
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        description={t.contact.description}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <Mail className="h-7 w-7 text-[var(--color-primary)]" />
              <h3 className="mt-4 font-semibold">{t.contact.emailTitle}</h3>
              <a
                href={`mailto:${profileIdentity.email}`}
                className="mt-1 block text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
              >
                {profileIdentity.email}
              </a>
              <div className="mt-4 flex items-center gap-2 text-[var(--color-muted-foreground)]">
                <Phone className="h-4 w-4 text-[var(--color-primary)]" />
                <a
                  href={`tel:${profileIdentity.phone.replace(/\s/g, '')}`}
                  className="hover:text-[var(--color-foreground)]"
                >
                  {profileIdentity.phone}
                </a>
              </div>
              <p className="mt-6 text-sm text-[var(--color-muted-foreground)]">
                {t.profile.availability}
              </p>
            </Card>
          </div>

          <div className="lg:col-span-3">
            {contact.isSuccess ? (
              <Card className="flex flex-col items-center p-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-[var(--color-accent)]" />
                <h3 className="mt-4 text-xl font-semibold">{t.contact.successTitle}</h3>
                <p className="mt-2 text-[var(--color-muted-foreground)]">
                  {contact.data?.message ?? t.contact.successFallback}
                </p>
              </Card>
            ) : (
              <Card className="p-6">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-sm font-medium">
                        {t.contact.name}
                      </label>
                      <Input
                        id="name"
                        name="name"
                        required
                        placeholder={t.contact.namePlaceholder}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-medium">
                        {t.contact.email}
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder={t.contact.emailPlaceholder}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="mb-2 block text-sm font-medium">
                      {t.contact.company}
                    </label>
                    <Input
                      id="company"
                      name="company"
                      placeholder={t.contact.companyPlaceholder}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium">
                      {t.contact.message}
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      minLength={10}
                      placeholder={t.contact.messagePlaceholder}
                    />
                  </div>

                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {error && <p className="text-sm text-red-400">{error}</p>}

                  <Button type="submit" size="lg" disabled={contact.isPending}>
                    {contact.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> {t.contact.sending}
                      </>
                    ) : (
                      t.contact.send
                    )}
                  </Button>
                </form>
              </Card>
            )}
          </div>
        </div>
      </Section>
    </>
  )
}
