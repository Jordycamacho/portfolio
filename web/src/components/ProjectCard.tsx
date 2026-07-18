import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'

import type { ProjectSummary } from '@/api/types'
import { GitHubIcon } from '@/components/icons'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { StatusBadge } from '@/components/StatusBadge'

export function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-all hover:-translate-y-1 hover:border-[var(--color-primary)]">
      <Link to={`/proyectos/${project.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/9] overflow-hidden bg-[var(--color-surface)]">
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-4xl font-bold text-[var(--color-muted-foreground)]">
              {project.title.charAt(0)}
            </div>
          )}
          <div className="absolute left-4 top-4">
            <StatusBadge status={project.status} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--color-muted-foreground)] transition-colors group-hover:text-[var(--color-primary)]" />
          </div>
          {project.tagline && (
            <p className="mb-4 text-sm text-[var(--color-muted-foreground)]">{project.tagline}</p>
          )}

          <div className="mb-4 mt-auto flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
            {project.tech.length > 4 && <Badge>+{project.tech.length - 4}</Badge>}
          </div>

          <div className="flex items-center gap-4 text-sm text-[var(--color-muted-foreground)]">
            {project.demoUrl && (
              <span className="inline-flex items-center gap-1">
                <ExternalLink className="h-4 w-4" /> Demo
              </span>
            )}
            {project.repoUrl && (
              <span className="inline-flex items-center gap-1">
                <GitHubIcon className="h-4 w-4" /> Código
              </span>
            )}
            {project.year && <span className="ml-auto">{project.year}</span>}
          </div>
        </div>
      </Link>
    </Card>
  )
}
