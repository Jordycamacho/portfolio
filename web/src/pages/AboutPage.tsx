import { Download, Mail, MapPin, Phone } from 'lucide-react'

import { Seo } from '@/components/Seo'
import { Section } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { profileIdentity, skillIcons } from '@/data/profile'
import { useI18n } from '@/i18n/I18nProvider'

export function AboutPage() {
  const { t } = useI18n()

  return (
    <>
      <Seo title={t.about.seoTitle} description={t.about.seoDescription} path="/sobre-mi" />

      <Section eyebrow={t.about.eyebrow} title={t.profile.headline}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-lg leading-relaxed text-[var(--color-muted-foreground)]">
              {t.profile.intro}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-muted-foreground)]">
              {t.about.bodyExtra}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/cv-jordy-camacho.pdf" target="_blank" rel="noopener noreferrer">
                <Button>
                  <Download className="h-4 w-4" /> {t.common.downloadCv}
                </Button>
              </a>
              <a href={`mailto:${profileIdentity.email}`}>
                <Button variant="outline">
                  <Mail className="h-4 w-4" /> {t.common.writeMe}
                </Button>
              </a>
            </div>
          </div>

          <Card className="h-fit p-6">
            <div className="space-y-4 text-sm">
              <p className="font-semibold">{profileIdentity.fullName}</p>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                <span>{t.profile.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                <a
                  href={`mailto:${profileIdentity.email}`}
                  className="hover:text-[var(--color-foreground)]"
                >
                  {profileIdentity.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                <a
                  href={`tel:${profileIdentity.phone.replace(/\s/g, '')}`}
                  className="hover:text-[var(--color-foreground)]"
                >
                  {profileIdentity.phone}
                </a>
              </div>
              <div className="rounded-lg bg-[var(--color-warning)] p-3 text-[var(--color-accent)]">
                {t.profile.availability}
              </div>
              <p className="text-[var(--color-muted-foreground)]">
                {t.profile.languages.join(' · ')}
              </p>
            </div>
          </Card>
        </div>
      </Section>

      <Section eyebrow={t.about.stackEyebrow} title={t.about.stackTitle} className="pt-0">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.skills.map((group) => {
            const Icon = skillIcons[group.key] ?? skillIcons.backend
            return (
              <Card key={group.key} className="p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Icon className="h-5 w-5 text-[var(--color-primary)]" />
                  <h3 className="font-semibold">{group.title}</h3>
                </div>
                <ul className="space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            )
          })}
        </div>
      </Section>

      <Section
        eyebrow={t.about.experienceEyebrow}
        title={t.about.experienceTitle}
        className="pt-0"
      >
        <div className="space-y-6">
          {t.timeline.map((item) => (
            <Card key={item.id} className="p-6">
              <p className="text-sm font-medium text-[var(--color-accent)]">{item.period}</p>
              <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
              <p className="mt-0.5 text-sm text-[var(--color-muted-foreground)]">
                {item.company}
                {item.location ? ` · ${item.location}` : ''}
              </p>
              <p className="mt-3 text-[var(--color-muted-foreground)]">{item.description}</p>
              {item.bullets.length > 0 && (
                <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow={t.about.educationEyebrow}
        title={t.about.educationTitle}
        className="pt-0"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {t.education.map((item) => (
            <Card key={item.id} className="p-6">
              <p className="text-sm font-medium text-[var(--color-accent)]">{item.period}</p>
              <h3 className="mt-1 font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
                {item.school}
                {item.location ? ` · ${item.location}` : ''}
              </p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  )
}
