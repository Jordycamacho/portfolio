import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'

import type { ProjectSummary } from '@/api/types'
import { GitHubIcon } from '@/components/icons'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { StatusBadge } from '@/components/StatusBadge'
import { useI18n } from '@/i18n/I18nProvider'
import { localizeProjectSummary } from '@/i18n/projectTranslations'

export function ProjectCard({ project }: { project: ProjectSummary }) {
  const { locale, t } = useI18n()
  const p = localizeProjectSummary(project, locale)

  return (
    <Card className="group flex flex-col overflow-hidden transition-all hover:-translate-y-1 hover:border-[var(--color-primary)]">
      <Link to={`/proyectos/${p.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/9] overflow-hidden bg-[var(--color-surface)]">
          {p.coverImage ? (
            <img
              src={p.coverImage}
              alt={p.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-4xl font-bold text-[var(--color-muted-foreground)]">
              {p.title.charAt(0)}
            </div>
          )}
          <div className="absolute left-4 top-4">
            <StatusBadge status={p.status} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--color-muted-foreground)] transition-colors group-hover:text-[var(--color-primary)]" />
          </div>
          {p.tagline && (
            <p className="mb-4 text-sm text-[var(--color-muted-foreground)]">{p.tagline}</p>
          )}

          <div className="mb-4 mt-auto flex flex-wrap gap-2">
            {p.tech.slice(0, 4).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
            {p.tech.length > 4 && <Badge>+{p.tech.length - 4}</Badge>}
          </div>

          <div className="flex items-center gap-4 text-sm text-[var(--color-muted-foreground)]">
            {p.demoUrl && (
              <span className="inline-flex items-center gap-1">
                <ExternalLink className="h-4 w-4" /> Demo
              </span>
            )}
            {p.repoUrl && (
              <span className="inline-flex items-center gap-1">
                <GitHubIcon className="h-4 w-4" /> {t.common.code}
              </span>
            )}
            {p.year && <span className="ml-auto">{p.year}</span>}
          </div>
        </div>
      </Link>
    </Card>
  )
}
