import { ArrowLeft, Check, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { useProject } from '@/api/projects'
import { GitHubIcon } from '@/components/icons'
import { Seo } from '@/components/Seo'
import { StatusBadge } from '@/components/StatusBadge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useI18n } from '@/i18n/I18nProvider'
import { localizeProjectDetail } from '@/i18n/projectTranslations'

export function ProjectDetailPage() {
  const { t, locale } = useI18n()
  const { slug } = useParams<{ slug: string }>()
  const { data: raw, isLoading, isError } = useProject(slug)
  const project = raw ? localizeProjectDetail(raw, locale) : undefined

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-4xl px-5 py-24 text-[var(--color-muted-foreground)]">
        {t.common.loadingProject}
      </div>
    )
  }

  if (isError || !project) {
    return (
      <div className="mx-auto w-full max-w-4xl px-5 py-24">
        <h1 className="text-2xl font-bold">{t.common.projectNotFound}</h1>
        <Link to="/proyectos" className="mt-4 inline-block text-[var(--color-primary)]">
          ← {t.common.backToProjects}
        </Link>
      </div>
    )
  }

  const cs = project.caseStudy

  return (
    <>
      <Seo
        title={`${project.title} — ${t.common.caseStudy}`}
        description={project.summary ?? project.tagline ?? project.title}
        path={`/proyectos/${project.slug}`}
        image={project.coverImage ?? undefined}
        type="article"
      />

      <article className="mx-auto w-full max-w-4xl px-5 py-14">
        <Link
          to="/proyectos"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-muted-foreground)] transition-colors hover:text-[var(--color-foreground)]"
        >
          <ArrowLeft className="h-4 w-4" /> {t.nav.projects}
        </Link>

        <header className="mt-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            {project.year && (
              <span className="text-sm text-[var(--color-muted-foreground)]">{project.year}</span>
            )}
          </div>
          <h1 className="text-4xl font-extrabold sm:text-5xl">{project.title}</h1>
          {project.tagline && (
            <p className="mt-4 text-xl text-[var(--color-muted-foreground)]">{project.tagline}</p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <Button>
                  <ExternalLink className="h-4 w-4" /> {t.common.demo}
                </Button>
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline">
                  <GitHubIcon className="h-4 w-4" /> {t.common.code}
                </Button>
              </a>
            )}
          </div>
        </header>

        {project.coverImage && (
          <div className="mt-10 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-solid)]">
            <img src={project.coverImage} alt={project.title} className="w-full" />
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.role && (
            <Card className="p-5">
              <p className="text-xs uppercase tracking-widest text-[var(--color-muted-foreground)]">
                {t.common.myRole}
              </p>
              <p className="mt-1 font-medium">{project.role}</p>
            </Card>
          )}
          {project.metrics.slice(0, 2).map((m) => (
            <Card key={m.label} className="p-5">
              <p className="text-xs uppercase tracking-widest text-[var(--color-muted-foreground)]">
                {m.label}
              </p>
              <p className="mt-1 font-medium">{m.value}</p>
            </Card>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        {project.description && (
          <p className="mt-10 text-lg leading-relaxed text-[var(--color-muted-foreground)]">
            {project.description}
          </p>
        )}

        {cs && (
          <div className="mt-12 space-y-10">
            {cs.problem && <CaseBlock title={t.common.problem} text={cs.problem} />}
            {cs.solution && <CaseBlock title={t.common.solution} text={cs.solution} />}
            {cs.architecture && <CaseBlock title={t.common.architecture} text={cs.architecture} />}

            {cs.highlights.length > 0 && (
              <section>
                <h2 className="mb-5 text-2xl font-bold">{t.common.highlights}</h2>
                <ul className="space-y-3">
                  {cs.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                      <span className="text-[var(--color-muted-foreground)]">{h}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {project.metrics.length > 0 && (
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {project.metrics.map((m) => (
              <Card key={m.label} className="p-5 text-center">
                <p className="text-lg font-bold text-gradient">{m.value}</p>
                <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">{m.label}</p>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-16 border-t border-[var(--color-border-solid)] pt-10 text-center">
          <p className="text-lg font-semibold">{t.common.wantSimilar}</p>
          <Link to="/contacto" className="mt-4 inline-block">
            <Button>{t.nav.cta}</Button>
          </Link>
        </div>
      </article>
    </>
  )
}

function CaseBlock({ title, text }: { title: string; text: string }) {
  return (
    <section>
      <h2 className="mb-3 text-2xl font-bold">{title}</h2>
      <p className="text-lg leading-relaxed text-[var(--color-muted-foreground)]">{text}</p>
    </section>
  )
}
