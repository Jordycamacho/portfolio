import { ArrowRight, Download, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

import { useProjects } from '@/api/projects'
import { ProjectCard } from '@/components/ProjectCard'
import { Seo } from '@/components/Seo'
import { Section } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { profileIdentity, skillIcons } from '@/data/profile'
import { useI18n } from '@/i18n/I18nProvider'
import { getSiteUrl } from '@/lib/utils'

export function HomePage() {
  const { t } = useI18n()
  const { data: featured } = useProjects(true)

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profileIdentity.name,
    jobTitle: t.profile.role,
    url: getSiteUrl(),
    email: `mailto:${profileIdentity.email}`,
    knowsAbout: ['Java', 'Spring Boot', 'Arquitectura Hexagonal', 'Microservicios', 'PostgreSQL', 'Android', 'React', 'Proxmox'],
  }

  return (
    <>
      <Seo
        title={t.home.seoTitle}
        description={t.home.seoDescription}
        path="/"
        jsonLd={personJsonLd}
      />

      <section className="relative overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:py-28">
          <div className="max-w-3xl animate-fade-up">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border-solid)] bg-[var(--color-muted)] px-4 py-1.5 text-sm text-[var(--color-muted-foreground)]">
              <Sparkles className="h-4 w-4 text-[var(--color-accent)]" />
              {t.profile.availability}
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.1] sm:text-6xl">
              {t.home.heroTitleBefore}
              <span className="text-gradient">{t.home.heroTitleHighlight}</span>
              {t.home.heroTitleAfter}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-[var(--color-muted-foreground)]">
              {t.profile.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/proyectos">
                <Button size="lg">
                  {t.home.viewProjects} <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/contacto">
                <Button size="lg" variant="outline">
                  {t.home.contact}
                </Button>
              </Link>
              <a href="/cv-jordy-camacho.pdf" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="ghost">
                  <Download className="h-4 w-4" /> {t.common.downloadCv}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow={t.home.stackEyebrow}
        title={t.home.stackTitle}
        description={t.home.stackDescription}
      >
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
        eyebrow={t.home.featuredEyebrow}
        title={t.home.featuredTitle}
        description={t.home.featuredDescription}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(featured ?? []).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="mt-10">
          <Link to="/proyectos">
            <Button variant="outline">
              {t.home.viewAllProjects} <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </Section>

      <Section>
        <Card className="overflow-hidden border-[var(--color-primary)]/30 bg-gradient-to-br from-[var(--color-card)] to-[var(--color-surface)] p-10 text-center sm:p-16">
          <h2 className="text-3xl font-bold sm:text-4xl">{t.home.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--color-muted-foreground)]">
            {t.home.ctaDescription}
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/contacto">
              <Button size="lg">
                {t.home.ctaButton} <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>
      </Section>
    </>
  )
}
